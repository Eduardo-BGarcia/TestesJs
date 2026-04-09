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

        if (usuario.emprestimosAtivos >= 3) {
            return false;
        }

        if (usuario.multaPendente > 50.00) {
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