import { HomePage } from '../page-objects/home.page';

describe('Home Page', () => {
  const homePage = new HomePage();

  beforeEach(() => {
    homePage.visit();
  });

  it('should display the app heading with the project title', () => {
    homePage.getHeading().should('be.visible').and('contain.text', 'Hello');
  });

  it('should display the congratulations message', () => {
    homePage.getWelcomeMessage().should('be.visible');
  });

  it('should render the Angular logo', () => {
    homePage.getAngularLogo().should('be.visible');
  });

  it('should display the quick-links pill group', () => {
    homePage.getPillGroup().should('exist');
    homePage.getPills().should('have.length.greaterThan', 0);
  });

  it('should contain an "Explore the Docs" link pointing to angular.dev', () => {
    homePage
      .getPillByTitle('Explore the Docs')
      .should('have.attr', 'href', 'https://angular.dev')
      .and('have.attr', 'target', '_blank');
  });

  it('should display social links section', () => {
    homePage.getSocialLinks().should('be.visible');
  });
});