// Pruebas E2E: simulan lo que haría una persona en la app (MSW responde en el navegador).
describe("Biblioteca Lecturas para Todos", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("1. Inicio: muestra la presentación y navega a cada sección", () => {
    cy.contains("h1", "Lecturas para Todos").should("be.visible");
    cy.get("nav").contains("Usuarios y préstamos").should("be.visible");

    cy.get("main").contains("a", "Usuarios y préstamos").click();
    cy.location("hash").should("eq", "#/usuarios");
    cy.contains("h1", "Usuarios y libros prestados").should("be.visible");

    cy.get("nav").contains("Libros por género").click();
    cy.location("hash").should("eq", "#/libros");
    cy.contains("h1", "Libros por género").should("be.visible");
  });

  it("2. Usuarios (REST): lista los usuarios con los datos y fechas de sus libros prestados", () => {
    cy.get("nav").contains("Usuarios y préstamos").click();
    cy.get("[data-testid=tarjeta-usuario]").should("have.length", 13);

    cy.contains("[data-testid=tarjeta-usuario]", "Camila Rojas").within(() => {
      cy.contains("2 préstamos activos").should("be.visible");
      cy.contains("td", "Cien años de soledad").should("be.visible");
      cy.contains("td", "Gabriel García Márquez").should("be.visible");
      cy.contains("td", "978-956-1013-1-3").should("be.visible");
      cy.contains("td", "01/12/2026").should("be.visible");
      cy.contains("td", "22/12/2026").should("be.visible");
      cy.contains("Devuelto").should("be.visible");
    });
  });

  it("3. Usuarios: busca por nombre y muestra los casos sin resultados y sin préstamos", () => {
    cy.get("nav").contains("Usuarios y préstamos").click();
    cy.get("[data-testid=tarjeta-usuario]").should("have.length", 13);

    cy.get("input[type=search]").type("valentina");
    cy.get("[data-testid=tarjeta-usuario]").should("have.length", 1).and("contain", "Valentina Araya");

    cy.get("input[type=search]").clear().type("ignacio");
    cy.get("[data-testid=tarjeta-usuario]").should("have.length", 1).and("contain", "Este usuario aún no ha pedido libros en préstamo.");

    cy.get("input[type=search]").clear().type("zzz");
    cy.get("[data-testid=tarjeta-usuario]").should("not.exist");
    cy.contains("Ningún usuario coincide con tu búsqueda.").should("be.visible");
  });

  it("4. Libros (GraphQL): filtra por género, respeta el máximo de 10 y muestra las copias", () => {
    cy.get("nav").contains("Libros por género").click();

    // Novela tiene 12 libros en total, pero solo se listan 10.
    cy.contains("button", "Novela").should("have.attr", "aria-pressed", "true");
    cy.get("[data-testid=tarjeta-libro]").should("have.length", 10);
    cy.get("[data-testid=resumen-genero]").should("contain", "Mostrando 10 de 12 libros del género Novela");

    cy.contains("[data-testid=tarjeta-libro]", "Los detectives salvajes").within(() => {
      cy.contains("Roberto Bolaño").should("be.visible");
      cy.contains("ISBN 978-956-").should("be.visible");
      cy.contains("Prestadas: 1").should("be.visible");
      cy.contains("Disponibles: 0").should("be.visible");
      cy.contains("Javiera Soto").should("be.visible");
    });

    cy.contains("button", "Historia").click();
    cy.get("[data-testid=tarjeta-libro]").should("have.length", 8);
    cy.get("[data-testid=resumen-genero]").should("contain", "Mostrando 8 de 8 libros del género Historia");
    cy.contains("[data-testid=tarjeta-libro]", "Sapiens").should("contain", "Disponibles: 2");
  });

  it("5. Estado (Redux): el género elegido se conserva al cambiar de página", () => {
    cy.get("nav").contains("Libros por género").click();
    cy.contains("button", "Fantasía").click();
    cy.get("[data-testid=resumen-genero]").should("contain", "Mostrando 10 de 11 libros del género Fantasía");

    cy.get("nav").contains("Usuarios y préstamos").click();
    cy.get("[data-testid=tarjeta-usuario]").should("have.length", 13);

    cy.get("nav").contains("Libros por género").click();
    cy.contains("button", "Fantasía").should("have.attr", "aria-pressed", "true");
    cy.get("[data-testid=resumen-genero]").should("contain", "Fantasía");
  });

  it("6. Ruta inexistente: muestra la página 404 y permite volver", () => {
    cy.visit("/#/no-existe");
    cy.contains("h1", "404").should("be.visible");
    cy.contains("a", "Volver al inicio").click();
    cy.contains("h1", "Lecturas para Todos").should("be.visible");
  });
});
