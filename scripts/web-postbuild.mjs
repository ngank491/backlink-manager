// out/web/web.html -> out/web/index.html (the server's entry page)
import { renameSync, existsSync } from 'node:fs'
if (existsSync('out/web/web.html')) renameSync('out/web/web.html', 'out/web/index.html')
