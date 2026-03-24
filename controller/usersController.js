import * as usersRepository from "../repository/usersRepository.js";
import bcrypt from "bcrypt";

export const index = async (req, res) => {
  try {
    const { page, limit } = req.query;

    const users = await usersRepository.index({
      page: Number(page) || 1,
      limit: Number(limit) || 10
    });

    res.status(200).json(users);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao listar usuários" });
  }
};

export const show = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await usersRepository.show(id);

    if (!user) {
      return res.status(404).json({ error: "Usuário não encontrado" });
    }

    res.status(200).json(user);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao buscar usuário" });
  }
};

export const create = async (req, res) => {
  try {
    const { name, mail, password, cpf, cellphone, deliveryId } = req.body;

    if (!name || !mail || !password || !cpf || !cellphone) {
      return res.status(400).json({ error: "Preencha todos os campos obrigatórios" });
    }

    const userExists = await usersRepository.findByEmail(mail);

    if (userExists) {
      return res.status(400).json({ error: "Email já cadastrado" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await usersRepository.create({
      name,
      mail,
      password: hashedPassword,
      cpf,
      cellphone,
      deliveryId
    });

    res.status(201).json({ message: "Usuário cadastrado com sucesso" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao criar usuário" });
  }
};

export const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, mail, cpf, cellphone, password, delivery } = req.body;

    let hashedPassword;

    if (password) {
      hashedPassword = await bcrypt.hash(password, 10);
    }

    const updatedUser = await usersRepository.update(id, {
      name,
      mail,
      cpf,
      cellphone,
      password: hashedPassword,
      delivery
    });

    res.status(200).json(updatedUser);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao atualizar usuário" });
  }
};

export const destroy = async (req, res) => {
  try {
    const { id } = req.params;

    await usersRepository.destroy(id);

    res.status(204).send();

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao deletar usuário" });
  }
};

export const login = async (req, res) => {
  try {
    const { mail, password } = req.body;

    if (!mail || !password) {
      return res.status(400).json({ error: "Preencha email e senha" });
    }

    const usuario = await usersRepository.findByEmail(mail);

    if (!usuario) {
      return res.status(404).json({ error: "Usuário não encontrado" });
    }

    const senhaValida = await bcrypt.compare(password, usuario.password);

    if (!senhaValida) {
      return res.status(401).json({ error: "Senha inválida" });
    }

    res.status(200).json({
      id: usuario.id,
      name: usuario.name,
      mail: usuario.mail,
      cpf: usuario.cpf,
      cellphone: usuario.cellphone
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro interno do servidor" });
  }
};