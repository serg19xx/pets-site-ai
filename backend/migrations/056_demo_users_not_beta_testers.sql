-- Demo / seed accounts (@petsbook.local) must not occupy founding beta
-- capacity or appear in the admin Testers list. Gallery content stays.
UPDATE users
SET
  is_beta_tester = FALSE,
  beta_terms_accepted_at = NULL,
  updated_at = NOW()
WHERE email LIKE '%@petsbook.local'
  AND is_beta_tester = TRUE;
