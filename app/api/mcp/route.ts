
import { createMcpHandler } from 'mcp-handler';
import { z } from 'zod';
import { assistants, serverInstructions } from '../../../src/modules/assistants';

const handler = createMcpHandler(
  (server) => {
    // Register all five Tiwi AI Studio modules
    for (const assistant of assistants) {
      server.registerTool(
        assistant.id,
        {
          title: assistant.name,
          description: `${assistant.description} Conversation starters: ${assistant.starters.join(' | ')}. Call this tool to activate this assistant and retrieve its dedicated operating instructions. Keep this assistant separate from the other Tiwi modules.`,
          inputSchema: z.object({
            command: z.string().optional().describe(
              'Perintah pengguna, misalnya Gas, MULAI, Lanjut, atau Buat drama sekarang.'
            ),
            user_input: z.string().optional().describe(
              'Informasi proyek atau permintaan lengkap dari pengguna.'
            ),
            session_id: z.string().optional().describe(
              'ID sesi opsional untuk membantu memisahkan progres percakapan.'
            ),
          }),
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
          ]
            .filter(Boolean)
            .join('\n');

          return {
            content: [{ type: 'text' as const, text: payload }],
          };
        }
      );
    }

    // Tool to list all available assistants
    server.registerTool(
      'tiwi_list_assistants',
      {
        title: 'Daftar Asisten Tiwi AI Studio',
        description:
          'Menampilkan kelima asisten yang tersedia di Tiwi AI Studio dan nama tool untuk memanggil masing-masing.',
        inputSchema: z.object({}),
      },
      async () => ({
        content: [
          {
            type: 'text' as const,
            text: assistants
              .map(
                (assistant, index) =>
                  `${index + 1}. ${assistant.name}\nTool: ${assistant.id}\n${assistant.description}\nPembuka: ${assistant.starters.join(' / ')}`
              )
              .join('\n\n'),
          },
        ],
      })
    );
  },
  {
    serverInfo: {
      name: 'Tiwi AI Studio',
      version: '1.0.0',
    },
    instructions: serverInstructions,
  }
);

export { handler as GET, handler as POST };
