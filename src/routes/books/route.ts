import express from 'express';
import validate from '../../middlewares/validate';
import { authValidation } from '../../validations';
import * as authController from './controller';
import auth from '../../middlewares/auth';
import * as bookValidation from './validation';
import * as bookController from './controller';

const router = express.Router();

router
  .route('/')
  .post(auth(), validate(bookValidation.createBook), bookController.createBook)
  .get(auth(), validate(bookValidation.getBooks), bookController.getBooks);

router
  .route('/:bookId')
  .get(auth(), validate(bookValidation.getBook), bookController.getBook)
  .put(auth(), validate(bookValidation.updateBook), bookController.updateBook)
  .delete(auth(), validate(bookValidation.deleteBook), bookController.deleteBook);

export default router;
