import { AnswersModel } from "../models/Answers.js";
import { TestsModel } from "../models/Tests.js";
import { UsersModel } from "../models/Users.js";
import axios from "axios";

export const answerSave = async (req, res) => {
    try {
        const { email, testId, answer, lessonId } = req.body;

        const test = await TestsModel.findById(testId);
        if (!test) {
            console.log("Тест не найден с ID:", testId);
            return res.status(404).json({ message: "Test not found" });
        }

        const isCorrect = test.variants.some(
            (variant) => variant.variant === answer && variant.isCorrect
        );

        const gptResponse = await axios.post(
            "https://api.openai.com/v1/chat/completions",
            {
                model: "gpt-3.5-turbo",
                messages: [
                    {
                        role: "system",
                        content: "You are a helpful assistant. Always respond in Russian.", // Системная инструкция
                    },
                    {
                        role: "user",
                        content: `Проверьте правильность ответа на вопрос. Вопрос: ${test.question}. Ответ пользователя: ${answer}. Правильный ли ответ? ${isCorrect ? "Да" : "Нет"}. Дайте подробный комментарий.`,
                    },
                ],
                max_tokens: 150,
            },
            {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${process.env.GPT_API_KEY}`,
                },
            }
        );

        const comment = gptResponse.data.choices[0]?.message?.content?.trim();

        const savedAnswer = await AnswersModel.create({
            email,
            test: testId,
            answer,
            lessonId,
            isCorrect,
            comment,
        });

        if (isCorrect) {
            const user = await UsersModel.findOneAndUpdate(
                { email },
                { $inc: { coins: 10 } },
                { new: true }
            );

            if (!user) {
                console.error(`Пользователь с email ${email} не найден`);
                return res.status(404).json({ message: "User not found" });
            }
        }

        res.status(201).json({
            message: "Answer saved",
            isCorrect,
            comment,
            savedAnswer,
        });
    } catch (err) {
        console.error("Ошибка сервера:", err.response?.data || err.message);
        res.status(500).json({ message: "Internal server error", error: err.message });
    }
};

export const answerFind = async (req, res) => {
    try {
        const { lessonId } = req.params;
        const { email } = req.query;

        const answer = await AnswersModel.findOne({ email, lessonId });

        if (!answer) {
            return res.status(200).json({ isAnswered: false });
        }

        res.status(200).json({
            isAnswered: true,
            isCorrect: answer.isCorrect,
            answer: answer.answer,
            comment: answer.comment,
        });
    } catch (error) {
        console.error("Ошибка сервера:", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
};

