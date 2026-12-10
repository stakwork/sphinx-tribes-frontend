describe('Bounty Filtering', () => {
  const workspaceName = 'TestWorkspaceForFiltering';

  const workspace: Cypress.Workspace = {
    loggedInAs: 'alice',
    name: workspaceName,
    description: 'A workspace for testing filters.',
    website: 'https://example.com',
    github: 'https://github.com/example'
  };

  const bounty1: Cypress.Bounty = {
    workspace: workspaceName,
    title: 'Bounty with TypeScript',
    category: 'Web development',
    coding_language: ['Typescript'],
    description: 'This bounty requires TypeScript',
    amount: '100',
    tribe: 'Test Tribe',
    estimate_session_length: '2 hours',
    estimate_completion_date: '09/10/2024',
    deliverables: 'TypeScript code',
    assign: ''
  };

  const bounty2: Cypress.Bounty = {
    workspace: workspaceName,
    title: 'Bounty with JavaScript',
    category: 'Web development',
    coding_language: ['Javascript'],
    description: 'This bounty requires JavaScript',
    amount: '150',
    tribe: 'Test Tribe',
    estimate_session_length: '3 hours',
    estimate_completion_date: '09/11/2024',
    deliverables: 'JavaScript code',
    assign: ''
  };

  const bounty3: Cypress.Bounty = {
    workspace: workspaceName,
    title: 'Bounty with Python',
    category: 'Web development',
    coding_language: ['Python'],
    description: 'This bounty requires Python',
    amount: '200',
    tribe: 'Test Tribe',
    estimate_session_length: '4 hours',
    estimate_completion_date: '09/12/2024',
    deliverables: 'Python code',
    assign: ''
  };

  beforeEach(() => {
    cy.login(workspace.loggedInAs);
    cy.wait(1000);
    cy.create_workspace(workspace);
    cy.wait(1000);
    
    // Create bounties with different skills
    cy.create_bounty(bounty1);
    cy.wait(1000);
    cy.create_bounty(bounty2);
    cy.wait(1000);
    cy.create_bounty(bounty3);
    cy.wait(1000);
  });

  it('should filter bounties by skill', () => {
    // Navigate to workspace bounties page
    cy.contains(workspaceName).click();
    cy.wait(1000);
    cy.get('a[href*="/workspace/bounties"]').then(($link) => {
      cy.wrap($link).invoke('removeAttr', 'target').click();
    });
    cy.wait(1000);

    // Verify all bounties are shown initially
    cy.contains(bounty1.title).should('exist');
    cy.contains(bounty2.title).should('exist');
    cy.contains(bounty3.title).should('exist');

    // Filter by TypeScript
    cy.contains('Skill').click();
    cy.wait(1000);
    cy.contains('Typescript').click();
    cy.wait(1000);

    // Verify only TypeScript bounty is shown
    cy.contains(bounty1.title).should('exist');
    cy.contains(bounty2.title).should('not.exist');
    cy.contains(bounty3.title).should('not.exist');

    // Clear filter
    cy.contains('Skill').click();
    cy.wait(1000);
    cy.contains('Clear').click();
    cy.wait(1000);

    // Verify all bounties are shown again
    cy.contains(bounty1.title).should('exist');
    cy.contains(bounty2.title).should('exist');
    cy.contains(bounty3.title).should('exist');

    // Filter by JavaScript
    cy.contains('Skill').click();
    cy.wait(1000);
    cy.contains('Javascript').click();
    cy.wait(1000);

    // Verify only JavaScript bounty is shown
    cy.contains(bounty1.title).should('not.exist');
    cy.contains(bounty2.title).should('exist');
    cy.contains(bounty3.title).should('not.exist');

    // Clear filter
    cy.contains('Skill').click();
    cy.wait(1000);
    cy.contains('Clear').click();
    cy.wait(1000);

    // Verify all bounties are shown again
    cy.contains(bounty1.title).should('exist');
    cy.contains(bounty2.title).should('exist');
    cy.contains(bounty3.title).should('exist');

    // Filter by Python
    cy.contains('Skill').click();
    cy.wait(1000);
    cy.contains('Python').click();
    cy.wait(1000);

    // Verify only Python bounty is shown
    cy.contains(bounty1.title).should('not.exist');
    cy.contains(bounty2.title).should('not.exist');
    cy.contains(bounty3.title).should('exist');

    cy.logout(workspace.loggedInAs);
  });
});
