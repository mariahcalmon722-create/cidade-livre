using System;
using System.Drawing;
using System.IO;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

namespace CidadeLivre
{
    // Programa nativo do Windows (.NET) que roda o MESMO jogo do Android, sem barra de navegador e sem internet.
    internal class MainForm : Form
    {
        readonly WebView2 web = new WebView2();
        bool full;

        public MainForm()
        {
            Text = "Cidade Livre";
            StartPosition = FormStartPosition.CenterScreen;
            ClientSize = new Size(1100, 760);
            WindowState = FormWindowState.Maximized;
            BackColor = Color.Black;
            KeyPreview = true;
            web.Dock = DockStyle.Fill;
            web.DefaultBackgroundColor = Color.Black;
            web.AccessibleName = "Cidade Livre";
            Controls.Add(web);
            Load += async (s, e) => await Init();
            KeyDown += (s, e) =>
            {
                if (e.KeyCode == Keys.F11) { ToggleFull(); e.Handled = true; }
            };
        }

        void ToggleFull()
        {
            full = !full;
            if (full) { FormBorderStyle = FormBorderStyle.None; WindowState = FormWindowState.Normal; WindowState = FormWindowState.Maximized; }
            else { FormBorderStyle = FormBorderStyle.Sizable; WindowState = FormWindowState.Maximized; }
        }

        async System.Threading.Tasks.Task Init()
        {
            try
            {
                string data = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Cidade Livre", "dados");
                Directory.CreateDirectory(data);
                var opts = new CoreWebView2EnvironmentOptions("--autoplay-policy=no-user-gesture-required --disable-features=Translate");
                var env = await CoreWebView2Environment.CreateAsync(null, data, opts);
                await web.EnsureCoreWebView2Async(env);
                var c = web.CoreWebView2;
                c.Settings.AreDevToolsEnabled = false;
                c.Settings.AreDefaultContextMenusEnabled = false;
                c.Settings.IsStatusBarEnabled = false;
                c.Settings.IsZoomControlEnabled = false;
                c.Settings.IsBuiltInErrorPageEnabled = false;
                c.Settings.AreBrowserAcceleratorKeysEnabled = false;
                c.NewWindowRequested += (s, e) => e.Handled = true;
                c.DocumentTitleChanged += (s, e) => { };
                string site = Path.Combine(AppContext.BaseDirectory, "site");
                c.SetVirtualHostNameToFolderMapping("jogo.cidadelivre", site, CoreWebView2HostResourceAccessKind.Allow);
                c.NavigationCompleted += (s, e) => web.Focus();
                c.Navigate("https://jogo.cidadelivre/index.html");
            }
            catch (Exception ex)
            {
                MessageBox.Show("Não foi possível iniciar o jogo. Instale ou atualize o Microsoft Edge WebView2 Runtime e abra de novo.\n\n" + ex.Message, "Cidade Livre", MessageBoxButtons.OK, MessageBoxIcon.Error);
                Close();
            }
        }
    }

    internal static class Program
    {
        [STAThread]
        static void Main()
        {
            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);
            Application.Run(new MainForm());
        }
    }
}
