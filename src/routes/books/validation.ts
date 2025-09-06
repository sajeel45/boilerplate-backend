import Joi from 'joi';

export const createBook = {
  body: Joi.object().keys({
    title: Joi.string().required(),
    author: Joi.string().required(),
    genre: Joi.string().required(),
  }),
}
export const updateBook = {
  params: Joi.object().keys({
    bookId: Joi.string().required(),
  }),
  body: Joi.object().keys({
    title: Joi.string(),
    author: Joi.string(),
    genre: Joi.string(),
    publishedDate: Joi.date(),
  }),
}

export const getBooks = {
  query: Joi.object().keys({
    title: Joi.string(),
    author: Joi.string(),
    genre: Joi.string(),
    publishedDate: Joi.date(),
    page: Joi.number().integer().min(1),
    limit: Joi.number().integer().min(1).max(100),
    sortBy: Joi.string(),
    order: Joi.string().valid('asc', 'desc'),
  }),
}

export const getBook = {
  params: Joi.object().keys({
    bookId: Joi.string().required(),
  }),
}

export const deleteBook = {
  params: Joi.object().keys({
    bookId: Joi.string().required(),
  }),
}