import "dotenv/config";
import { Client, GatewayIntentBits } from "discord.js"

const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent]
})

client.on("messageCreate", (message) => {
    // console.log(message.content)
    // console.log(message)
    if (message.author.bot) return;
    if (message.content.startsWith("create")) {
        const url = message.content.split("create")[1]
        return message.reply({
            content: "genrating short id for " + url
        })
    }
    message.reply({
        content: "hii, i am bot"
    })
})


client.on("interactionCreate", (interaction) => {
    console.log(interaction);
    interaction.reply("pong")

})

client.login(process.env.DISCORD_TOKEN)