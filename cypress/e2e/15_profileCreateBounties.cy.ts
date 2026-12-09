import { faker } from '@faker-js/faker';
import { UserProfilePage } from '../pages/userProfilePage';
import { BountyPage } from '../pages/bountyPage';
import { LoginPage } from '../pages/loginPage';

describe('Profile Create Bounties', () => {
  let userProfilePage: UserProfilePage;
  let bountyPage: BountyPage;
  let loginPage: LoginPage;

  before(() => {
    userProfilePage = new UserProfilePage();
    bountyPage = new BountyPage();
    loginPage = new LoginPage();
    loginPage.login();
  });

  it('should create a bounty and show pending state', () => {
    const bountyTitle = faker.lorem.words(3);
    const bountyDescription = faker.lorem.paragraph();
    const bountyAmount = faker.datatype.number({ min: 1000, max: 10000 });

    // Navigate to profile page
    userProfilePage.visit();

    // Click on create bounty button
    userProfilePage.clickCreateBountyButton();

    // Fill bounty form
    userProfilePage.fillBountyTitle(bountyTitle);
    userProfilePage.fillBountyDescription(bountyDescription);
    userProfilePage.fillBountyAmount(bountyAmount);

    // Submit bounty
    userProfilePage.submitBounty();

    // Verify pending state is shown
    bountyPage.verifyPendingState();

    // Verify bounty appears in created bounties list
    userProfilePage.verifyBountyInList(bountyTitle);
  });
});
