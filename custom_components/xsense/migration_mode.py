"""Migration policy for the destination repository."""

EXPORT_ONLY = False


def async_migration_notice(hass):
    """The destination does not create an upstream migration warning."""
