const Livro = require("../../src/model/Livro");
const Usuario = require("../../src/model/Usuario");
const ServicoEmprestimo = require("../../src/service/ServicoEmprestimo");
const casos = require("../service/data/emprestimo.json");

describe("Emprestimo", () => {
    test('Testa usuário e livro válido', () => {
        // Arange
        const usuario = new Usuario({ id: 1, nome: 'User 1', ativo: true, emprestimosAtivos: 0, multaPendente: 0 });
        const livro = new Livro({ id: 1, titulo: 'Livro 1', disponivel: true });

        // Act
        const saida = ServicoEmprestimo.autorizarEmprestimo(usuario, livro);

        // Assert
        expect(saida).toBe(true);
    });

    test('Testa se o livro está disponível', () => {
        // Arrange
        const usuario = new Usuario({ id: 1, nome: 'User 1', ativo: true, emprestimosAtivos: 0, multaPendente: 0 });
        const livro = new Livro({ id: 1, titulo: 'Livro 1', disponivel: false });

        // Act
        const saida = ServicoEmprestimo.autorizarEmprestimo(usuario, livro);

        // Assert
        expect(saida).toBe(false);
    });

    test('Testa usuário inválido, e o livro está disponível', () => {
        // Arrange
        const usuario = new Usuario({ id: 1, nome: 'User 1', ativo: false, emprestimosAtivos: 0, multaPendente: 0 });
        const livro = new Livro({ id: 1, titulo: 'Livro 1', disponivel: true });

        // Act
        const saida = ServicoEmprestimo.autorizarEmprestimo(usuario, livro);

        // Assert
        expect(saida).toBe(false);
    });

    test.each(casos)('$descricao', (casos) => {
        // Arrange
        const usuario = new Usuario({ 
            id: 1, nome: 'User 1', ativo: casos.ativo, emprestimosAtivos: casos.emprestimosAtivos, multaPendente: casos.multaPendente
        });
        
        const livro = new Livro({ 
            id: 1, titulo: 'Livro 1', disponivel: casos.livro 
        });

        // Act
        const saida = ServicoEmprestimo.autorizarEmprestimo(usuario, livro);

        // Assert
        expect(casos.saida).toBe(saida);
    });
});

