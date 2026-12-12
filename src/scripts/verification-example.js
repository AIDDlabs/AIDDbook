export const requirements = {
  R1: { slug: 'grant-access', title: 'Grant access', rule: 'WHEN a user submits valid credentials, the access service SHALL grant access.', scenarios: [
    { name: 'Correct password', given: 'a registered user with a valid password', when: 'the user submits those credentials', then: 'access is granted' }
  ] },
  R2: { slug: 'deny-access', title: 'Deny access', rule: 'IF a user submits invalid credentials, THEN the access service SHALL deny access.', scenarios: [
    { name: 'Wrong password', given: 'a registered user', when: 'the user submits an incorrect password', then: 'access is denied' },
    { name: 'Unknown user', given: 'an email with no registered account', when: 'credentials are submitted for that email', then: 'access is denied' }
  ] }
};
