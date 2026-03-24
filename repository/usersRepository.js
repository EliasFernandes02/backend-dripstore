import prisma from "../config/prisma.js";

const userSelect = {
  id: true,
  name: true,
  mail: true,
  cpf: true,
  cellphone: true,
  delivery: {
    select: {
      address: true,
      city: true,
      state: true,
      zip_code: true,
      neighborhood: true
    }
  }
};

export const index = async ({ page = 1, limit = 10 }) => {
  const skip = (page - 1) * limit;

  const [users, total] = await prisma.$transaction([
    prisma.user.findMany({
      skip,
      take: limit,
      select: userSelect,
      orderBy: { id: "desc" }
    }),
    prisma.user.count()
  ]);

  return {
    total,
    page,
    limit,
    data: users
  };
};

export const show = async (id) => {
  return await prisma.user.findUnique({
    where: { id: Number(id) },
    select: userSelect
  });
};

export const findByEmail = async (mail) => {
  return await prisma.user.findUnique({
    where: { mail }
  });
};

export const create = async (data) => {
  return await prisma.user.create({
    data: {
      name: data.name,
      mail: data.mail,
      password: data.password,
      cpf: data.cpf,
      cellphone: data.cellphone,
      deliveryId: data.deliveryId || null
    }
  });
};

export const update = async (id, data) => {
  const { delivery, ...userData } = data;

  return await prisma.user.update({
    where: { id: Number(id) },
    data: {
      name: userData.name,
      mail: userData.mail,
      cpf: userData.cpf,
      cellphone: userData.cellphone,
      password: userData.password || undefined,
      delivery: delivery ? {
        upsert: {
          create: {
            address: delivery.address,
            city: delivery.city,
            state: delivery.state,
            zip_code: delivery.zip_code,
            neighborhood: delivery.neighborhood,
          },
          update: {
            address: delivery.address,
            city: delivery.city,
            state: delivery.state,
            zip_code: delivery.zip_code,
            neighborhood: delivery.neighborhood,
          }
        }
      } : undefined
    },
    select: userSelect
  });
};

export const destroy = async (id) => {
  return await prisma.user.delete({
    where: { id: Number(id) }
  });
};