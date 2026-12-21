import { Client, Events, GatewayIntentBits } from 'discord.js';
import { DISCORD_CATEGORIES, DISCORD_ROLES } from './structure';

const token = process.env.DISCORD_BOT_TOKEN;
const inviteUrl = process.env.DISCORD_INVITE_URL;

if (!token) {
  console.log('XForge Discord bot ready. Set DISCORD_BOT_TOKEN and DISCORD_INVITE_URL when authorized.');
  console.log(`Configured categories (${DISCORD_CATEGORIES.length}):`, DISCORD_CATEGORIES.join(', '));
  console.log(`Configured roles (${DISCORD_ROLES.length}):`, DISCORD_ROLES.join(', '));
  process.exit(0);
}

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers]
});

client.once(Events.ClientReady, (readyClient) => {
  console.log(`XForge Discord bot connected as ${readyClient.user.tag} (${inviteUrl ?? 'invite unset'})`);
});

client.on(Events.GuildMemberAdd, async (member) => {
  const welcomeChannel = member.guild.channels.cache.find((c) => c.name === 'welcome' && c.isTextBased());
  if (welcomeChannel && welcomeChannel.isTextBased()) {
    await welcomeChannel.send(
      `Welcome to XForge, ${member.user.username}. Run \`/verify\` to link your XForge ID and review community guidelines.`
    );
  }
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'verify') {
    await interaction.reply({
      content: 'Visit XForge Cloud -> Privacy and Security to generate your one-time Discord verification code.',
      ephemeral: true
    });
  } else if (interaction.commandName === 'ticket') {
    await interaction.reply({
      content: 'Support ticket intake queued. Please describe your issue without sharing passwords or tokens.',
      ephemeral: true
    });
  } else if (interaction.commandName === 'sync-roles') {
    await interaction.reply({
      content: 'Role sync requires a linked XForge ID and active API connection.',
      ephemeral: true
    });
  } else {
    await interaction.reply({ content: 'Action logged for staff review.', ephemeral: true });
  }
});

client.login(token);
