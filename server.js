'use strict'

import Koa from 'koa';
import Router from '@koa/router'
import cors from '@koa/cors';
import slow from 'koa-slow';

const app = new Koa();
const router = new Router();

//Включаем CORS
app.use(cors());

app.use(slow({delay: 5000}))

//Маршрут для получения новостей
router.get('/api/data', async (ctx) => {
  ctx.body = {
    title: 'Новость дня',
    firstText: 'Это содержимое новости полученное с сервера',
    secondText: 'Погода в Санкт-Петербурге отличная, +15, дождь'
  };
});

//Подключаем маршруты
app
  .use(router.routes())
  .use(router.allowedMethods())

//Запускаем сервер
const PORT = process.env.PORT || 3000;
app.listen(PORT);