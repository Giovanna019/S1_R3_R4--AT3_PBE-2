import { Produto } from '.../models/Produto.js';
import produtoRepository from '../repositories/produtoRepository.js';

const produtoController = {

    criar: async (req, res) => {
        try {
            const { idCategoria, nome, valor, caminhoImagem } = req.body;

            const produto = Produto.criar({
                idCategoria,
                nome,
                valor,
                caminhoImagem
            });

            const result = await produtoRepository.criar(produto);
            res.status(201).json(result);

        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    },

    atualizar: async (req, res) => {
        try {
            const id = Number(req.query.id);
            const { idCategoria, nome, valor, caminhoImagem } = req.body;

            const produto = Produto.editar({
                idCategoria,
                nome,
                valor,
                caminhoImagem
            }, id);

            const result = await produtoRepository.editar(produto);
            res.status(200).json(result);

        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    },

    deletar: async (req, res) => {
        try {
            const id = Number(req.params.id);
            const result = await produtoRepository.deletar(id);
            res.status(200).json(result);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    selecionar: async (req, res) => {
        try {
            const result = await produtoRepository.selecionar();
            res.status(200).json(result);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
};

export default produtoController;