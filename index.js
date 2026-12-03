require('dotenv').config();
const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.on('messageCreate', async message => {
  if (message.author.bot) return;

  if (message.content === 'test1') {
    const embed = new EmbedBuilder()
      .setTitle('**faq**')
      .setColor('#FFFFFF')
      .setDescription(`1. **what is larp hub?**

larp hub is a community where you can express yourself, share your hobbies and make new friends! We offer a welcoming environment, exciting giveaways, daily minigames, exclusive roles, fun emotes, up-to-date media and trends, and so much more

2. **how do I get the colour roles?**

you must first reach <@&1577405344022266046> (lv.20) before you can unlock colour roles in <#1576971092919328878>

3. **how do I unlock guild promotion perms?**

you must first reach <@&1577405136483913800> (lv.15) before you can unlock self advertisement perms in <#1577785968709206176>

4. **how does the ranking system work?**

gain XP by being active in chat, with enough XP you can unlock new perks
<@&1577052667652477008>
<@&1577054077072703610> lv1. larper (can join giveaways)
<@&1577368589370007744> lv5. true larper (image + soundboard perms access in general & all vc channels)
<@&1577403580434878544> lv10. no limit to the larp (can join nitro+decor giveaways)
<@&1577405136483913800> lv15. (Perm to self advertise in self advertisement channel)
<@&1577405344022266046> lv20. larp champion (colour role access)
<@&1577405440629669975> lv25. Aura monster

5. **can i appeal disciplinary action and issues?**

absolutely, if you believe you or a friend have been misunderstood, or have any general issues you can appeal by making a ticket in <#1576823045094510795>`);

    await message.channel.send({ embeds: [embed] });
  }
});

client.login(process.env.DISCORD_TOKEN);
require('http').createServer((req, res) => {
  res.end('Bot is running');
}).listen(process.env.PORT || 3000);
