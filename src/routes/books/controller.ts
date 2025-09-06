import httpStatus from 'http-status';
import { Request, Response } from 'express';
import catchAsync from '../../utils/catchAsync';
import * as bookService from './service';
import pick from '../../utils/pick';
import ApiError from '../../utils/ApiError';

export const createBook = catchAsync(async (req: Request, res: Response) => {
  // Assuming bookService.createBook is a function that creates a book
  const book = await bookService.addBook(req.body);
  res.status(httpStatus.CREATED).send(book);
});

export const getBooks = catchAsync(async (req: Request, res: Response) => {
  const filter = pick(req.query, ['title', 'author', 'genre']);
  const options = pick(req.query, ['sortBy', 'limit', 'page']);
  const books = await bookService.queryBooks(filter, options);
  res.send(books);
});

export const getBook = catchAsync(async (req: Request, res: Response) => {
  const book = await bookService.getBookById(req.params.id);
  if (!book) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Book not found');
  }
  res.send(book);
});

export const updateBook = catchAsync(async (req: Request, res: Response) => {
  const book = await bookService.updateBookById(req.params.id, req.body);
  if (!book) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Book not found');
  }
  res.send(book);
});

export const deleteBook = catchAsync(async (req: Request, res: Response) => {
  const book = await bookService.deleteBookById(req.params.bookId);
  if (!book) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Book not found');
  }
  res.status(httpStatus.NO_CONTENT).send();
});
