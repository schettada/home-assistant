/* Migration uses the authenticated frontend APIs, never Marketplace storage. */
export function stable(value) {
  if (Array.isArray(value)) return `[${value.map(stable).join(",")}]`;
  if (value && typeof value === "object") return `{${Object.keys(value).sort().map(k => `${JSON.stringify(k)}:${stable(value[k])}`).join(",")}}`;
  return JSON.stringify(value);
}

export function references(value, ids) {
  if (typeof value === "string") return ids.some(id => value.includes(id));
  if (Array.isArray(value)) return value.some(item => references(item, ids));
  if (value && typeof value === "object") return Object.values(value).some(item => references(item, ids));
  return false;
}

export function errorText(error) {
  for (const value of [error?.body?.message, error?.error?.message, error?.message,
    error?.body?.error, error?.error, error?.statusText]) {
    if (typeof value === "string" && value.trim()) return value;
  }
  if (typeof error === "string" && error.trim()) return error;
  return error?.status_code || error?.status
    ? `Home Assistant returned HTTP ${error.status_code || error.status}`
    : "Home Assistant did not return a readable error. Check its logs for details.";
}

export async function readRequest(action, stage, timeoutMs = 30000) {
  let timer;
  try {
    return await Promise.race([
      Promise.resolve().then(action),
      new Promise((_, reject) => { timer = setTimeout(
        () => reject(new Error("The request timed out. No export was downloaded.")), timeoutMs);
      }),
    ]);
  } catch (error) {
    throw new Error(`${stage}: ${errorText(error)}`);
  } finally {
    clearTimeout(timer);
  }
}

export async function exportData(hass, entry) {
  const source = await readRequest(
    () => hass.callApi("GET", `xsense/migration?entry_id=${encodeURIComponent(entry)}`),
    "Reading X-Sense backup");
  if (source?.format !== "xsense-migration" || !Array.isArray(source.devices)
      || !Array.isArray(source.entities) || !Array.isArray(source.automations)) {
    throw new Error("The exporter returned an incomplete backup. No file was downloaded.");
  }
  return {...source, created_at: new Date().toISOString()};
}

export async function applyPlan(hass, plan, restoreSettings) {
  if (plan.legacy_alarm_entities?.length) {
    throw new Error("Prepare the legacy alarm registry entries before restoring.");
  }
  // Preflight every automation before making any change. Config endpoints do
  // not provide compare-and-swap, so check again immediately before each save.
  const check = async item => {
    const current = await hass.callApi("GET", `config/automation/config/${encodeURIComponent(item.id)}`);
    if (stable(current) === stable(item.after)) return false;
    if (stable(current) !== stable(item.before)) throw new Error(`Automation ${item.id} changed since export. Import stopped.`);
    return true;
  };
  const undo = (plan.created_entities || []).map(entity_id => () =>
    hass.callWS({type:"config/entity_registry/remove", entity_id}));
  try {
    for (const item of plan.automations) await check(item);
    for (const operation of plan.operations) {
      await hass.callWS(operation.apply);
      undo.push(() => hass.callWS(operation.undo));
    }
    for (const item of plan.automations) {
      if (!await check(item)) continue;
      await hass.callApi("POST", `config/automation/config/${encodeURIComponent(item.id)}`, item.after);
      undo.push(async () => {
        const current = await hass.callApi("GET", `config/automation/config/${encodeURIComponent(item.id)}`);
        if (stable(current) !== stable(item.after)) throw new Error(`Automation ${item.id} changed during rollback`);
        await hass.callApi("POST", `config/automation/config/${encodeURIComponent(item.id)}`, item.before);
      });
    }
    await restoreSettings();
  } catch (error) {
    const failures = [];
    for (const restore of undo.reverse()) {
      try { await restore(); } catch (failure) { failures.push(errorText(failure)); }
    }
    throw new Error(`${errorText(error)}${failures.length ? `; rollback incomplete: ${failures.join("; ")}. Keep the export.` : "; acknowledged registry and automation changes rolled back."} The failed request may have reached Home Assistant. Check its state before retrying.`);
  }
}

class XSenseMigrationPanel extends HTMLElement {
  set hass(value) {
    this._hass = value;
    if (!this.started && this.isConnected) { this.started = true; this.initialize(); }
  }
  connectedCallback() {
    if (this._hass && !this.started) { this.started = true; this.initialize(); }
  }
  async initialize() {
    this.attachShadow({mode:"open"});
    this.shadowRoot.innerHTML = `<style>
      :host{display:block;color:var(--primary-text-color);background:var(--primary-background-color);min-height:100%;font-family:var(--ha-font-family-body,Roboto,sans-serif)}
      *{box-sizing:border-box} [hidden]{display:none!important}
      header{height:64px;display:flex;align-items:center;gap:16px;padding:0 24px;border-bottom:1px solid var(--divider-color)}
      h1{font-size:20px;font-weight:500;margin:0;line-height:1.4}
      main{max-width:800px;margin:0 auto;padding:24px}
      section{padding:24px 0;border-bottom:1px solid var(--divider-color)}
      h2{font-size:18px;font-weight:500;margin:0 0 16px}
      p{font-size:14px;line-height:1.6;margin:8px 0;color:var(--secondary-text-color)}
      .actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:20px;align-items:center}
      #account{display:block;width:100%;max-width:480px;height:56px;padding:0 16px;border:1px solid var(--divider-color);border-radius:4px;background:var(--card-background-color,var(--primary-background-color));color:var(--primary-text-color);font:inherit;font-size:16px;color-scheme:inherit}
      #account:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}ha-button{max-width:100%}
      button{height:40px;padding:0 20px;border:1px solid var(--primary-color);border-radius:20px;background:transparent;color:var(--primary-color);font:inherit;font-size:14px;cursor:pointer}
      button[appearance=accent]{background:var(--primary-color);color:var(--text-primary-color,#fff)}
      button:disabled{opacity:.45;cursor:default}button:focus-visible{outline:2px solid var(--primary-color);outline-offset:3px}
      #status{white-space:pre-wrap;overflow-wrap:anywhere;padding:16px 0;font-size:14px;line-height:1.6}
      #status.error{color:var(--error-color)} #file-name{overflow-wrap:anywhere;min-width:0}
      #account-title{color:var(--primary-text-color);font-weight:500;overflow-wrap:anywhere}
      @media(max-width:600px){header{padding:0 16px}main{padding:16px}section{padding:20px 0}}
    </style>
    <header><ha-menu-button></ha-menu-button><h1>X-Sense Backup</h1></header>
    <main>
      <section id="account-section"><h2>X-Sense account</h2><p id="account-title"></p><select id="account" aria-label="X-Sense account" hidden></select></section>
      <section><h2>Export</h2>
        <p id="migration" hidden>Keep this export and a full Home Assistant backup before removing the old integration. Keep your automations and configuration files.</p>
        <p>Backup files contain private device settings and automation configurations. Do not share them publicly.</p>
        <div class="actions"><ha-button id="export" appearance="accent" disabled>Export backup</ha-button></div>
      </section>
      <section id="import"><h2>Import</h2>
        <input id="file" type="file" accept="application/json,.json" hidden>
        <div class="actions"><ha-button id="choose" appearance="outlined" disabled>Choose backup</ha-button><span id="file-name">No file selected</span></div>
        <div class="actions"><ha-button id="preview" appearance="outlined" disabled>Check import</ha-button><ha-button id="apply" appearance="accent" disabled>Restore backup</ha-button></div>
      </section>
      <div id="status" role="status" aria-live="polite"></div>
    </main>`;
    // Old Core frontends do not register ha-button. Keep exports usable there
    // without importing private frontend chunks or depending on Lovelace.
    if (!customElements.get("ha-button")) {
      for (const original of this.shadowRoot.querySelectorAll("ha-button")) {
        const button = document.createElement("button");
        for (const attribute of original.attributes) button.setAttribute(attribute.name, attribute.value);
        button.type = "button";
        button.textContent = original.textContent;
        original.replaceWith(button);
      }
    }
    this.form = this.shadowRoot.getElementById("account");
    this.shadowRoot.querySelector("ha-menu-button").hass = this._hass;
    this.form.addEventListener("change", event => {
      if (this.busy) return;
      this.selectedEntry = event.target.value;
      this.plan = null;
      this.controls();
    });
    this.shadowRoot.getElementById("export").onclick = () => this.run(() => this.export(), "export");
    this.shadowRoot.getElementById("choose").onclick = () => this.shadowRoot.getElementById("file").click();
    this.shadowRoot.getElementById("preview").onclick = () => this.run(() => this.preview(), "preview");
    this.shadowRoot.getElementById("apply").onclick = () => this.run(() => this.apply(), "apply");
    this.shadowRoot.getElementById("file").onchange = () => {
      this.plan = null;
      this.shadowRoot.getElementById("file-name").textContent = this.shadowRoot.getElementById("file").files[0]?.name || "No file selected";
      this.controls();
    };
    await this.run(async () => {
      this.status("Loading accounts...");
      const metadata = await readRequest(() => this._hass.callApi("GET","xsense/migration"),"Loading accounts");
      this.exportOnly = metadata.export_only;
      this.shadowRoot.querySelector("h1").textContent = this.exportOnly ? "X-Sense Migration" : "X-Sense Backup";
      this.shadowRoot.getElementById("migration").hidden = !this.exportOnly;
      this.shadowRoot.getElementById("import").hidden = this.exportOnly;
      this.entries = metadata.entries;
      if (!this.entries.length) throw new Error("No X-Sense account is configured.");
      this.selectedEntry = this.entries[0].id;
      const title = this.shadowRoot.getElementById("account-title");
      title.textContent = this.entries[0].account_label || this.entries[0].title;
      if (this.entries.length > 1) {
        for (const entry of this.entries) this.form.add(new Option(entry.account_label || entry.title, entry.id));
        this.form.value = this.selectedEntry;
        this.form.hidden = false;
        title.hidden = true;
      }
      this.ready = true;
      this.status("");
    });
  }
  get entry() { return this.selectedEntry; }
  status(text, error = false) {
    const status = this.shadowRoot.getElementById("status");
    status.textContent = text;
    status.classList.toggle("error", error);
    status.setAttribute("role", error ? "alert" : "status");
  }
  controls() {
    this.form.disabled = this.busy;
    for (const id of ["export","choose","preview","apply"]) {
      const button = this.shadowRoot.getElementById(id);
      button.disabled = this.busy || !this.ready
        || (id === "preview" && !this.shadowRoot.getElementById("file").files.length)
        || (id === "apply" && !this.plan);
      button.loading = this.busy && this.activeButton === id;
    }
  }
  async run(action, button) {
    if (this.busy) return;
    this.busy = true;
    this.activeButton = button;
    this.controls();
    try { await action(); } catch (error) { this.status(errorText(error), true); }
    finally { this.busy = false; this.controls(); }
  }
  async export() {
    this.status("Reading X-Sense settings and saved automation references...");
    const source = await exportData(this._hass, this.entry);
    const blob = new Blob([JSON.stringify(source,null,2)],{type:"application/json"});
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url; anchor.download = "xsense-backup.json";
    anchor.click(); setTimeout(() => URL.revokeObjectURL(url),10000);
    this.status(`Exported ${source.devices.length} devices, ${source.entities.length} entities and ${source.automations.length} automations. Keep the file private. Scripts and dashboards with internal device IDs need manual review.`);
  }
  async preview() {
    this.plan = null;
    const file = this.shadowRoot.getElementById("file").files[0];
    if (!file || file.size > 8 * 1024 * 1024) throw new Error("Choose a backup smaller than 8 MiB.");
    this.status("Checking backup...");
    this.source = JSON.parse(await file.text());
    this.plan = await readRequest(() => this._hass.callApi("POST","xsense/migration",{action:"preview",entry_id:this.entry,source:this.source}),"Checking backup");
    this.status(`Matched ${this.source.devices.length} devices and ${this.source.entities.length} entities. ${this.plan.automations.length} automation configurations checked. Close other configuration editors before restoring.`);
    if (this.plan.legacy_alarm_entities?.length) {
      this.status(`Matched ${this.source.devices.length} devices and ${this.source.entities.length} saved entities. The legacy SBS50 alarm entry will retain its saved configuration and references, but remains unavailable without supported security sensors. Close other configuration editors before restoring.`);
    }
  }
  async apply() {
    if (!this.plan || !confirm("Restore X-Sense entity IDs, settings and automation references?")) return;
    this.status("Restoring backup...");
    const entry = this.entry;
    const fresh = await readRequest(() => this._hass.callApi("POST","xsense/migration",{action:"preview",entry_id:entry,source:this.source}),"Checking backup");
    const plan = fresh.legacy_alarm_entities?.length
      ? await readRequest(() => this._hass.callApi("POST","xsense/migration",{action:"restore_plan",entry_id:entry,source:this.source}),"Preparing restore")
      : fresh;
    await applyPlan(this._hass,plan,() => this._hass.callApi("POST","xsense/migration",{action:"settings",entry_id:entry,source:this.source}));
    this.plan = null;
    this.status("X-Sense restore complete. Check that your devices, entity IDs, settings, and automations are present and working. Keep the backup file until you have verified everything. No Home Assistant restart is required.");
  }
}
export function panelElementName(moduleUrl = import.meta.url) {
  const version = new URL(moduleUrl).searchParams.get("v");
  return version ? `xsense-backup-panel-${version.replaceAll(".", "-")}` : "xsense-backup-panel";
}
const elementName = panelElementName();
if (globalThis.customElements && !customElements.get(elementName)) {
  customElements.define(elementName,XSenseMigrationPanel);
}
