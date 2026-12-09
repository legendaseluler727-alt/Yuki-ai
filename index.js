
const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once('ready', () => {
  console.log(`Yuki sudah online sebagai ${client.user.tag}!`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  if (message.mentions.has(client.user)) {
    await message.reply(
      `Hai! Aku Yuki. Senang berkenalan denganmu! ❄️`
    );
  }
});

client.login(process.env.DISCORD_TOKEN);
