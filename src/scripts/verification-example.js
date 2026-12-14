export const requirements = {
  R1: {
    title: 'Require valid credentials',
    rule: 'WHEN a user attempts to sign in, the service SHALL grant access only if the credentials are valid.'
  },
  R2: {
    title: 'Explain a failed sign-in',
    rule: 'WHEN a user submits invalid credentials, the service SHALL show an error.'
  }
};

export const scenarios = [
  {
    id: 'SC0001',
    requirements: ['R1'],
    name: 'Sign in with a correct password',
    given: 'a registered user',
    when: 'the user submits the correct password',
    then: 'the service grants access'
  },
  {
    id: 'SC0002',
    requirements: ['R1', 'R2'],
    name: 'Reject an incorrect password',
    given: 'a registered user',
    when: 'the user submits an incorrect password',
    then: 'the service shows an error and the user stays signed out'
  }
];
