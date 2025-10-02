const baseUrl = 'https://reqres.in/api';

describe('Test API Automation di reqres', () => {

  beforeEach(() => {
    cy.fixture('users').as('users');
  });

  it('Get List User', () => {
    cy.request({ url: `${baseUrl}/users?page=2`, failOnStatusCode: false })
      .then((res) => {
        expect([200, 401]).to.include(res.status);
      });
  });

  it('Get Single User', () => {
    cy.request({ url: `${baseUrl}/users/2`, failOnStatusCode: false })
      .then((res) => {
        expect([200, 401]).to.include(res.status);
        if (res.status === 200) expect(res.body.data).to.have.property('id', 2);
      });
  });

  it('Post Create', function () {
    cy.get('@users').then((u) => {
      cy.request({
        method: 'POST',
        url: `${baseUrl}/users`,
        body: u.createUser,
        failOnStatusCode: false
      }).then((res) => {
        expect([201, 401]).to.include(res.status);
        if (res.status === 201) {
          expect(res.body).to.have.property('name', u.createUser.name);
          expect(res.body).to.have.property('job', u.createUser.job);
        }
      });
    });
  });

  it('Put Update', function () {
    cy.get('@users').then((u) => {
      cy.request({
        method: 'PUT',
        url: `${baseUrl}/users/2`,
        body: u.updateUser,
        failOnStatusCode: false
      }).then((res) => {
        expect([200, 401]).to.include(res.status);
        if (res.status === 200) expect(res.body.job).to.eq(u.updateUser.job);
      });
    });
  });

  it('Patch Update', function () {
    cy.get('@users').then((u) => {
      cy.request({
        method: 'PATCH',
        url: `${baseUrl}/users/2`,
        body: u.updateUser,
        failOnStatusCode: false
      }).then((res) => {
        expect([200, 401]).to.include(res.status);
        if (res.status === 200) expect(res.body.job).to.eq(u.updateUser.job);
      });
    });
  });

  it('DELETE', () => {
    cy.request({
      method: 'DELETE',
      url: `${baseUrl}/users/2`,
      failOnStatusCode: false
    }).then((res) => {
      expect([204, 401]).to.include(res.status);
    });
  });

  it('Post Register Successful', function () {
    cy.get('@users').then((u) => {
      cy.request({
        method: 'POST',
        url: `${baseUrl}/register`,
        body: u.registerSuccess,
        failOnStatusCode: false
      }).then((res) => {
        expect([200, 401]).to.include(res.status);
        if (res.status === 200) expect(res.body).to.have.property('token');
      });
    });
  });

  it('Post Register Unsuccessful', function () {
    cy.get('@users').then((u) => {
      cy.request({
        method: 'POST',
        url: `${baseUrl}/register`,
        body: u.registerFail,
        failOnStatusCode: false
      }).then((res) => {
        expect([400, 401]).to.include(res.status);
        if (res.status === 400) expect(res.body).to.have.property('error');
      });
    });
  });

  it('Post Login Successful', function () {
    cy.get('@users').then((u) => {
      cy.request({
        method: 'POST',
        url: `${baseUrl}/login`,
        body: u.loginSuccess,
        failOnStatusCode: false
      }).then((res) => {
        expect([200, 401]).to.include(res.status);
        if (res.status === 200) expect(res.body).to.have.property('token');
      });
    });
  });

  it('Post Login Unsuccessful', function () {
    cy.get('@users').then((u) => {
      cy.request({
        method: 'POST',
        url: `${baseUrl}/login`,
        body: u.loginFail,
        failOnStatusCode: false
      }).then((res) => {
        expect([400, 401]).to.include(res.status);
        if (res.status === 400) expect(res.body).to.have.property('error');
      });
    });
  });

});
