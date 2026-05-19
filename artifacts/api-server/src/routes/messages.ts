import { Router } from "express";
import { randomUUID } from "crypto";

const router = Router();

interface Message {
  id: string;
  userId: string;
  content: string;
  fromSeller: boolean;
  createdAt: string;
}

const messages: Message[] = [];

const SELLER_AUTO_REPLIES = [
  "Здравствуйте! Благодарю за обращение. Чем могу помочь?",
  "Конечно, с удовольствием отвечу на ваш вопрос!",
  "Хороший выбор! Этот товар сейчас очень популярен.",
  "Да, доставка осуществляется по всей стране. Срок — 3-5 рабочих дней.",
  "Возврат и обмен возможны в течение 14 дней с момента получения.",
  "Все наши джинсы изготовлены из высококачественного денима. Размерная сетка стандартная.",
  "Если не уверены в размере — рекомендую взять на размер больше, особенно для slim-моделей.",
];

router.get("/messages", (req, res) => {
  const { userId } = req.query as { userId?: string };
  if (!userId) {
    res.status(400).json({ error: "userId is required" });
    return;
  }

  const userMessages = messages.filter((m) => m.userId === userId);
  res.json(userMessages);
});

router.post("/messages", (req, res) => {
  const { userId, content } = req.body as { userId: string; content: string };

  if (!userId || !content) {
    res.status(400).json({ error: "userId and content are required" });
    return;
  }

  const userMessage: Message = {
    id: randomUUID(),
    userId,
    content,
    fromSeller: false,
    createdAt: new Date().toISOString(),
  };
  messages.push(userMessage);

  const replyDelay = 1000 + Math.random() * 2000;
  setTimeout(() => {
    const reply =
      SELLER_AUTO_REPLIES[Math.floor(Math.random() * SELLER_AUTO_REPLIES.length)];
    const sellerMessage: Message = {
      id: randomUUID(),
      userId,
      content: reply,
      fromSeller: true,
      createdAt: new Date().toISOString(),
    };
    messages.push(sellerMessage);
  }, replyDelay);

  res.status(201).json(userMessage);
});

export default router;
