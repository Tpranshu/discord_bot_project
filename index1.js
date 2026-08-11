import "dotenv/config";
import { Client, GatewayIntentBits } from "discord.js";
import Groq from "groq-sdk";

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

client.once("ready", () => {
    console.log(`Bot is online as ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {

    // Bot ke messages ignore karo
    if (message.author.bot) return;

    // !ask se start nahi hai to ignore
    if (!message.content.startsWith("!ask")) return;

    const question = message.content.slice(4).trim();

    if (!question) {
        return message.reply("Question likho.");
    }

    try {
        await message.channel.sendTyping();

        const completion = await groq.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: "You are a helpful Discord AI assistant. Answer clearly and concisely."
                },
                {
                    role: "user",
                    content: question
                }
            ],
            model: "llama-3.3-70b-versatile"
        });

        const answer = completion.choices[0]?.message?.content;

        if (!answer) {
            return message.reply("AI ne koi response nahi diya.");
        }

        await message.reply(answer);

    } catch (error) {
        console.error("Groq Error:", error);

        await message.reply(
            "AI se response lene me problem aa gayi."
        );
    }
});

client.login(process.env.DISCORD_TOKEN);