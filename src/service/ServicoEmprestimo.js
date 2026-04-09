const constantes  = require("../../__test__/service/constantes");

class ServicoEmprestimo {
    static autorizarEmprestimo(usuario, livro) {
        return this.validarUsuario(usuario) && this.validarLivro(livro);
    }

    static validarUsuario(usuario) {
        if (usuario == null) {
            return false;
        }

        if (!usuario.ativo) {
            return false;
        }

        if (usuario.emprestimosAtivos >= constantes.EMPRESTIMOS_ATIVOS) {
            return false;
        }

        if (usuario.multaPendente > constantes.MULTA_PENDENTE) {
            return false;
        }

        return true;
    }

    static validarLivro(livro) {
        if (livro != null && livro.disponivel) {
            return true;
        } else {
            return false;
        }
    }
}
module.exports = ServicoEmprestimo;