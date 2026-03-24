import prisma from "../config/prisma.js"

export const index = async () => {
    let results = await prisma.product.findMany()
    return results
}

export const show = async (id) => {
  let results = await prisma.product.findUnique({
    where: {
      id: Number(id)
    },
    include: {
      mark: true,
      category: true
    }
  })

  return results
}

export const create = async (data) => {
  return await prisma.product.create({
    data: {
    name: data.name,
    description: data.description,
    price: data.price,
    categoryId: Number(data.categoryId),
    markId: Number(data.markId)
    }
  });
};

export const update = async (id, data) => {
  const results = await prisma.product.update({
    where: {
      id: Number(id),
    },
    data: {
      name: data.name,
      description: data.description,
      price: data.price,
      markId: Number(data.markId),
      categoryId: Number(data.categoryId)
    }
  })

  return results
}


export const destroy = async (id) => {


    const results = await prisma.product.delete({
        where: {
            id: Number(id),
        },
    })
    return results
}