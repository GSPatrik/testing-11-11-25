// - Albumy existujú: skontroluje či sa zobrazujú albumy
describe("Albums exist: checks if albums are displayed", () => {
    it("Visits the home page and checks for album cards", () => {
        cy.visit("http://localhost:3000/");
        cy.get("[data-cy=album-card]").should("have.length.greaterThan", 0);
    });
});
// - Album details: ak kliknem na album detail button, presmeruje ma na detail albumu a na stránke sú piesne
describe("Clicking on album detail button redirects to album detail page with songs", () => {
    it("Clicks on the detail button of the first album and checks for song list", () => {
        cy.visit("http://localhost:3000/");
        cy.get("[data-cy=detail-button]").first().click();
        cy.url().should("include", "/album/");
        cy.get("[data-cy=song-list]").should("exist");
    });
});
// - Album žánre: všetky albumy majú svoj žáner
describe("All albums have their genre displayed", () => {
    it("Checks that each album card has a genre badge", () => {
        cy.visit("http://localhost:3000/");
        cy.get("[data-cy=album-card]").each(($el) => {
            cy.wrap($el).find(".badge").should("exist");
        });
    });
});
// - Mobilné zobrazenie: search input box sa zmenší
describe("Mobile view: search input box resizes", () => {
    it("Checks the search input box size on mobile view", () => {
        cy.viewport(375, 667);
        cy.visit("http://localhost:3000/");
        cy.get("input[type='text']").should("have.class", "w-24");
    });
});

// - Validácia vyhľadávania: prázdny vstup ma pošle na no search query stránku
describe("Search validation: empty input redirects to no search query page", () => {
    it("Submits an empty search and checks the URL", () => {
        cy.visit("http://localhost:3000/");
        cy.get("input[type='text']").clear();
        cy.get("[data-cy=search-button]").click();
        cy.url().should("include", "/search");
    });
});
// - Autor BIO: každý autor má svoje bio
describe("Each author has their bio displayed", () => {
    it("Navigates to an author's detail page and checks for bio", () => {
        cy.visit("http://localhost:3000/");
        cy.get("[data-cy=album-card]")
            .first()
            .within(() => {
                cy.get("a").first().click();
            });
        cy.url().should("include", "/author/");
        cy.get("[data-cy=author-bio]").should("exist").and("not.be.empty");
    });
});

// - Footer obsah: footer obsahuje text "Footer"
describe("Footer content: footer contains the text 'Footer'", () => {
    it("Checks that the footer contains the text 'Footer'", () => {
        cy.visit("http://localhost:3000/");
        cy.get("footer").contains("Footer"); 
    });
});

// - Navigácia cez navbar funguje: kliknutie na rôzne linky v navbar presmeruje na správne stránky
describe("Navbar navigation works: clicking on various links in the navbar redirects to correct pages", () => {
    it("Clicks on the Spotify logo and checks redirection to home page", () => {
        cy.visit("http://localhost:3000/album/1");
        cy.get(".navbar").contains("Spotify").click();
        cy.url().should("eq", "http://localhost:3000/");
    });

    it("Performs a search and checks redirection to search results page", () => {
        cy.visit("http://localhost:3000/");
        cy.get("input[type='text']").type("Test Search");
        cy.get("[data-cy=search-button]").click();
        cy.url().should("include", "/search?q=Test+Search");
    });
});