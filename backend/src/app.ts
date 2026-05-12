import 'dotenv/config';
import path from 'path';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import { errors } from 'celebrate';
import requestLogger from './middlewares/log/request';
import errorLogger from './middlewares/log/error';
import productsRouter from './routes/products';
import ordersRouter from './routes/orders';
import errorHandler from './middlewares/error/error-handler';

const { PORT, DB_ADDRESS } = process.env;

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(cors());

mongoose.connect(DB_ADDRESS!);

app.use(requestLogger);

app.use('/product', productsRouter);
app.use('/order', ordersRouter);

app.use(errorLogger);

app.use(errors());
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Установлено соединение на порте ${PORT}`);
});
