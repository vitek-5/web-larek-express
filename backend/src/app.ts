import 'dotenv/config';
import path from 'path';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import { errors } from 'celebrate';
import requestLogger from './middlewares/log/request';
import errorLogger from './middlewares/log/error';
import routes from './routes/index';
import errorHandler from './middlewares/error/error-handler';
import notFoundHandler from './middlewares/error/not-found-handler';

const { PORT, DB_ADDRESS } = process.env;

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(cors());

const startServer = async () => {
  try {
    await mongoose.connect(DB_ADDRESS!);
    app.listen(PORT, () => {
      console.log(`Сервер запущен на порте ${PORT}`);
    });
  } catch (err) {
    console.error('Ошибка подключения к MongoDB:', err);
    process.exit(1);
  }
};

app.use(requestLogger);

app.use(routes);
app.use(notFoundHandler);

app.use(errorLogger);

app.use(errors());
app.use(errorHandler);

startServer();
