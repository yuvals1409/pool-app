-- Portal tables are accessed via SECURITY DEFINER RPCs, not direct PostgREST reads.
-- Explicit deny policies satisfy advisors and block accidental direct table access.

CREATE POLICY portal_config_no_direct
  ON portal_config
  FOR ALL
  TO authenticated, anon
  USING (false)
  WITH CHECK (false);

CREATE POLICY portal_sessions_no_direct
  ON portal_sessions
  FOR ALL
  TO authenticated, anon
  USING (false)
  WITH CHECK (false);

CREATE POLICY portal_audit_log_no_direct
  ON portal_audit_log
  FOR ALL
  TO authenticated, anon
  USING (false)
  WITH CHECK (false);
