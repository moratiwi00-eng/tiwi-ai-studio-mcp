import { createMcpHandler } from 'mcp-handler';
import { z } from 'zod';
import { assistants, serverInstructions } from '../../../src/modules/assistants';

const handler = createMcpHandler(
  (server) => {
    for (const assistant of assistants) {
      server.registerTool(
        assistant.id,
        {
          title: assistant.name,
          description: `${assistant.description} Conversation starters: ${assistant.starters.join(' | ')}. Call this tool to activate this assistant and retrieve its dedicated operating instructions. Keep this assistant separate from the other Tiwi modules.`,
          inputSchema: {
            command: z.string().optional().describe('Perintah pengguna, misalnya Gas, MULAI, Lanjut, atau Buat drama sekarang.'),
            user_input: z.string().optional().describe('Informasi proyek atau permintaan lengkap dari pengguna.'),
            session_id: z.string().optional().describe('ID sesi opsional untuk membantu memisahkan progres percakapan.'),
          },
        },
        async ({ command, user_input, session_id }) => {
          const payload = [
            `ASISTEN AKTIF: ${assistant.name}`,
            `MODULE_ID: ${assistant.id}`,
            session_id ? `SESSION_ID: ${session_id}` : '',
            command ? `PERINTAH: ${command}` : '',
            user_input ? `INPUT PENGGUNA: ${user_input}` : '',
            '',
            'INSTRUKSI OPERASIONAL MODUL:',
            assistant.system,
            '',
            'TANGGUNG JAWAB MODEL:',
            'Gunakan instruksi ini untuk merespons pengguna pada giliran ini dan lanjutkan workflow modul ini. Jika informasi belum cukup, ikuti aturan form/gate modul. Jangan mengaku bahwa tool telah menghasilkan media jika hanya memberikan prompt.',
          ].filter(Boolean).join('\n');
          return { content: [{ type: 'text', text: payload }] };
        },
      );
    }

    server.registerTool(
      'tiwi_list_assistants',
      {
        title: 'Daftar Asisten Tiwi AI Studio',
        description: 'Menampilkan kelima asisten yang tersedia di Tiwi AI Studio dan nama tool untuk memanggil masing-masing.',
        inputSchema: {},
      },
      async () => ({
        content: [{
          type: 'text',
          text: assistants.map((a, i) => `${i + 1}. ${a.name}\nTool: ${a.id}\n${a.description}\nPembuka: ${a.starters.join(' / ')}`).join('\n\n'),
        }],
      }),
    );
  },
  { serverInfo: { name: 'Tiwi AI Studio', version: '1.0.0' }, instructions: serverInstructions },
  { redisUrl: process.env.REDIS_URL, disableSse: true },
);

export { handler as GET, handler as POST };
