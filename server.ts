import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express, { type Request, type Response, type NextFunction } from 'express';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

// Passcode gate configuration: SITE_PASSCODE env var takes precedence over one-time claimed scrypt hash.
const PASSCODE_FILE = path.resolve(__dirname, '.data', 'access-passcode.json');
const ENV_PASSCODE = (process.env.SITE_PASSCODE || '').trim();

interface StoredPasscodeHash {
  salt: string;
  hash: string;
}

function readStoredPasscode(): StoredPasscodeHash | null {
  try {
    if (!fs.existsSync(PASSCODE_FILE)) return null;
    const raw = fs.readFileSync(PASSCODE_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoredPasscodeHash>;
    if (
      typeof parsed.salt === 'string' &&
      parsed.salt.length >= 16 &&
      typeof parsed.hash === 'string' &&
      parsed.hash.length >= 64
    ) {
      return { salt: parsed.salt, hash: parsed.hash };
    }
    return null;
  } catch {
    return null;
  }
}

function hashPasscode(passcode: string, saltHex: string): string {
  return crypto.scryptSync(passcode, Buffer.from(saltHex, 'hex'), 64).toString('hex');
}

function verifyPasscodeConstantTime(input: string): boolean {
  if (ENV_PASSCODE) {
    const a = crypto.createHash('sha256').update(input, 'utf8').digest();
    const b = crypto.createHash('sha256').update(ENV_PASSCODE, 'utf8').digest();
    return crypto.timingSafeEqual(a, b);
  }
  const stored = readStoredPasscode();
  if (!stored) return false;
  const candidate = crypto.scryptSync(input, Buffer.from(stored.salt, 'hex'), 64);
  const expected = Buffer.from(stored.hash, 'hex');
  if (candidate.length !== expected.length) return false;
  return crypto.timingSafeEqual(candidate, expected);
}

function isPasscodeConfigured(): boolean {
  return Boolean(ENV_PASSCODE) || readStoredPasscode() !== null;
}

const RATE_WINDOW_MS = 60 * 1000;
const RATE_MAX_FAILS = 6;
const failedAttempts = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): { allowed: boolean; retrySec: number } {
  const now = Date.now();
  const entry = failedAttempts.get(ip);
  if (!entry || entry.resetAt <= now) {
    return { allowed: true, retrySec: 0 };
  }
  if (entry.count >= RATE_MAX_FAILS) {
    return { allowed: false, retrySec: Math.ceil((entry.resetAt - now) / 1000) };
  }
  return { allowed: true, retrySec: 0 };
}

function recordFailedAttempt(ip: string): void {
  const now = Date.now();
  const entry = failedAttempts.get(ip);
  if (!entry || entry.resetAt <= now) {
    failedAttempts.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

function clearFailedAttempts(ip: string): void {
  failedAttempts.delete(ip);
}

setInterval(() => {
  const now = Date.now();
  for (const [ip, entry] of failedAttempts.entries()) {
    if (entry.resetAt <= now) failedAttempts.delete(ip);
  }
}, 5 * 60 * 1000).unref();

interface RealmStage {
  index: number;
  name: string;
  title: string;
  requiredEnergy: number;
  description: string;
}

interface ArtifactItem {
  id: string;
  name: string;
  grade: string;
  element: string;
  power: number;
  equipped: boolean;
  icon: 'lotus' | 'seal' | 'sword' | 'mirror' | 'lantern' | 'jade';
  summary: string;
}

interface TechniqueItem {
  id: string;
  name: string;
  category: 'Tâm pháp' | 'Kiếm quyết' | 'Thân pháp' | 'Trận pháp';
  rank: string;
  mastery: number;
  maxMastery: number;
  summary: string;
}

interface DecreeItem {
  id: string;
  title: string;
  category: 'Sắc lệnh' | 'Tâm đắc' | 'Bí lục';
  content: string;
  createdAt: string;
}

interface SystemState {
  masterName: string;
  systemName: string;
  authority: string;
  realmIndex: number;
  spiritualEnergy: number;
  spiritStones: number;
  meditationCount: number;
  realms: RealmStage[];
  artifacts: ArtifactItem[];
  techniques: TechniqueItem[];
  decrees: DecreeItem[];
}

interface SessionRecord {
  token: string;
  createdAt: number;
  expiresAt: number;
  state: SystemState;
}

const SESSION_TTL_MS = 4 * 60 * 60 * 1000;
const sessions = new Map<string, SessionRecord>();

function createInitialState(): SystemState {
  return {
    masterName: 'Hắc Lãnh Nguyệt',
    systemName: 'Hệ thống Thần Giới',
    authority: 'Chủ nhân tối cao',
    realmIndex: 2,
    spiritualEnergy: 7400,
    spiritStones: 128400,
    meditationCount: 18,
    realms: [
      {
        index: 0,
        name: 'Hư Không Cảnh',
        title: 'Sơ nhập thần môn',
        requiredEnergy: 1500,
        description: 'Cảm nhận linh khí tinh tú giữa biển đêm, khai mở thức hải ban đầu.',
      },
      {
        index: 1,
        name: 'Tinh Thần Cảnh',
        title: 'Ngưng tụ tinh phách',
        requiredEnergy: 4000,
        description: 'Thu nạp quang hoa tinh vân, rèn đúc nguyên thần bất diệt.',
      },
      {
        index: 2,
        name: 'Huyền Nguyệt Cảnh',
        title: 'Ánh trăng tím trấn thế',
        requiredEnergy: 10000,
        description: 'Điều khiển huyền nguyệt trận đồ, cộng hưởng toàn bộ thành trì Thần Giới.',
      },
      {
        index: 3,
        name: 'Thần Vương Cảnh',
        title: 'Chưởng quản thiên luật',
        requiredEnergy: 18000,
        description: 'Mở rộng thần vực khắp cửu thiên, pháp tắc vạn vật quy phục dưới ấn ký.',
      },
      {
        index: 4,
        name: 'Chí Tôn Thần Giới',
        title: 'Vô thượng chủ nhân',
        requiredEnergy: 30000,
        description: 'Cảnh giới tối cao vĩnh hằng, dung hợp hư thực và định đoạt tinh hà.',
      },
    ],
    artifacts: [
      {
        id: 'tu-nguyet-lien-hoa',
        name: 'Tử Nguyệt Liên Hoa',
        grade: 'Thần khí tối thượng',
        element: 'Huyền Nguyệt',
        power: 9850,
        equipped: true,
        icon: 'lotus',
        summary: 'Đóa sen tím nở trên cánh cổng Thần Giới, thanh lọc tà khí và khuếch đại linh lực gấp bội.',
      },
      {
        id: 'hac-tinh-than-an',
        name: 'Hắc Tinh Thần Ấn',
        grade: 'Bản mệnh ấn ký',
        element: 'Hư Không',
        power: 9420,
        equipped: true,
        icon: 'seal',
        summary: 'Tín vật tối cao xác nhận quyền uy của Hắc Lãnh Nguyệt trên toàn bộ cấm chế thần điện.',
      },
      {
        id: 'vo-cuc-thien-kiem',
        name: 'Vô Cực Thiên Kiếm',
        grade: 'Cổ thần binh',
        element: 'Tinh Ngân',
        power: 8760,
        equipped: false,
        icon: 'sword',
        summary: 'Thanh kiếm rèn từ mảnh trăng bạc cổ đại, một đường kiếm xẻ đôi màn đêm vô tận.',
      },
      {
        id: 'u-minh-nguyet-canh',
        name: 'U Minh Nguyệt Cảnh',
        grade: 'Tiên thiên bảo kính',
        element: 'Ảo Ảnh',
        power: 7640,
        equipped: false,
        icon: 'mirror',
        summary: 'Mặt gương chiếu thấu chân giả trong tam giới, phản xạ mọi đòn thần niệm xâm nhập.',
      },
      {
        id: 'tu-vi-thien-dang',
        name: 'Tử Vi Thiên Đăng',
        grade: 'Hộ điện linh khí',
        element: 'Linh Hỏa',
        power: 6890,
        equipped: true,
        icon: 'lantern',
        summary: 'Ngọn đèn treo trước thềm cổng lớn, dẫn lối linh hồn lạc phương và soi sáng kết giới.',
      },
      {
        id: 'huyen-bang-ngoc-gian',
        name: 'Huyền Băng Ngọc Giản',
        grade: 'Truyền thừa ngọc giản',
        element: 'Hàn Băng',
        power: 6150,
        equipped: false,
        icon: 'jade',
        summary: 'Lưu giữ khẩu quyết cổ sơ từ thuở khai thiên và toàn bộ mật ước của thành trì.',
      },
    ],
    techniques: [
      {
        id: 'hac-nguyet-tam-kinh',
        name: 'Hắc Nguyệt Tâm Kinh',
        category: 'Tâm pháp',
        rank: 'Chí tôn thiên cấp',
        mastery: 86,
        maxMastery: 100,
        summary: 'Vận chuyển linh khí theo quỹ đạo mặt trăng tím, bồi dưỡng thần hồn tĩnh tại và vô hạ.',
      },
      {
        id: 'ngan-ha-tram-quyet',
        name: 'Ngân Hà Trảm Quyết',
        category: 'Kiếm quyết',
        rank: 'Thần cấp thượng phẩm',
        mastery: 72,
        maxMastery: 100,
        summary: 'Ngưng tụ ánh sáng tinh ngân thành kiếm khí sắc lạnh xuyên qua mọi tầng phòng ngự.',
      },
      {
        id: 'huyen-anh-luu-van',
        name: 'Huyền Ảnh Lưu Vân Bộ',
        category: 'Thân pháp',
        rank: 'Thần cấp trung phẩm',
        mastery: 64,
        maxMastery: 100,
        summary: 'Thoắt ẩn thoắt hiện giữa màn sương tím, chỉ một bước chân đã vượt ngoài ngàn dặm.',
      },
      {
        id: 'cuu-tinh-phong-mon-tran',
        name: 'Cửu Tinh Phong Môn Trận',
        category: 'Trận pháp',
        rank: 'Chí tôn thiên cấp',
        mastery: 91,
        maxMastery: 100,
        summary: 'Đại trận phong ấn hai cánh cổng Thần Giới, chỉ mở ra khi nhận đúng mật ấn chủ nhân.',
      },
      {
        id: 'tu-la-linh-nguyen-phap',
        name: 'Tử La Linh Nguyên Pháp',
        category: 'Tâm pháp',
        rank: 'Thần cấp thượng phẩm',
        mastery: 58,
        maxMastery: 100,
        summary: 'Chuyển hóa tinh hoa từ liên hoa tím thành linh nguyên thuần khiết để đột phá cảnh giới.',
      },
    ],
    decrees: [
      {
        id: 'decree-1',
        title: 'Khởi mở Cửu Tinh Phong Môn',
        category: 'Sắc lệnh',
        content: 'Cổng Thần Giới chỉ đáp ứng duy nhất mệnh lệnh của chủ nhân tối cao Hắc Lãnh Nguyệt. Mọi lượt xâm nhập trái phép đều bị trận pháp chặn đứng tại ngoài cổng.',
        createdAt: '22/12/2026',
      },
      {
        id: 'decree-2',
        title: 'Ghi chép về Tử Nguyệt Liên Hoa',
        category: 'Bí lục',
        content: 'Vào thời khắc trăng tím lên cao nhất, hai đóa liên hoa hai bên cánh cổng cộng hưởng cùng pháp trận trung tâm, mở ra hành lang dẫn thẳng đến điện chính.',
        createdAt: '21/12/2026',
      },
      {
        id: 'decree-3',
        title: 'Tâm đắc Huyền Nguyệt Cảnh',
        category: 'Tâm đắc',
        content: 'Tĩnh tại mới thấu được biến hóa của tinh hà. Trước khi đột phá Thần Vương Cảnh, cần tích lũy đủ linh khí và giữ cho thần thức luôn sáng trong.',
        createdAt: '20/12/2026',
      },
    ],
  };
}

function pruneExpiredSessions() {
  const now = Date.now();
  for (const [token, record] of sessions.entries()) {
    if (record.expiresAt <= now) {
      sessions.delete(token);
    }
  }
}

setInterval(pruneExpiredSessions, 10 * 60 * 1000).unref();

interface AuthedRequest extends Request {
  session?: SessionRecord;
}

function requireAuth(req: AuthedRequest, res: Response, next: NextFunction): void {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Phiên truy cập chưa được khởi tạo.' });
    return;
  }
  const token = header.slice('Bearer '.length).trim();
  const record = sessions.get(token);
  if (!record || record.expiresAt <= Date.now()) {
    if (record) {
      sessions.delete(token);
    }
    res.status(401).json({ error: 'Phiên truy cập đã hết hạn. Vui lòng mở lại cổng.' });
    return;
  }
  req.session = record;
  next();
}

function formatTodayVi(): string {
  const d = new Date();
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({ limit: '16kb' }));

  app.get('/api/system/auth-status', (_req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      configured: isPasscodeConfigured(),
      locked: true,
    });
  });

  app.post('/api/system/setup-passcode', (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    if (isPasscodeConfigured()) {
      res.status(409).json({ error: 'Mật khẩu khóa cổng đã được thiết lập trước đó.' });
      return;
    }

    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode : '';
    const confirm = typeof req.body?.confirm === 'string' ? req.body.confirm : '';

    if (passcode.length < 4 || passcode.length > 64) {
      res.status(400).json({ error: 'Mật khẩu phải từ 4 đến 64 ký tự.' });
      return;
    }
    if (passcode !== confirm) {
      res.status(400).json({ error: 'Hai lần nhập mật khẩu chưa khớp.' });
      return;
    }

    const dataDir = path.dirname(PASSCODE_FILE);
    const resolvedTarget = path.resolve(PASSCODE_FILE);
    if (!resolvedTarget.startsWith(path.resolve(__dirname) + path.sep)) {
      res.status(500).json({ error: 'Không thể lưu thiết lập mật khẩu.' });
      return;
    }

    try {
      fs.mkdirSync(dataDir, { recursive: true });
      const salt = crypto.randomBytes(16).toString('hex');
      const hash = hashPasscode(passcode, salt);
      // Atomic exclusive create prevents race conditions from overwriting a claimed passcode
      fs.writeFileSync(resolvedTarget, JSON.stringify({ salt, hash }), {
        encoding: 'utf8',
        flag: 'wx',
        mode: 0o600,
      });
    } catch (err) {
      const code = (err as NodeJS.ErrnoException)?.code;
      if (code === 'EEXIST') {
        res.status(409).json({ error: 'Mật khẩu khóa cổng đã được thiết lập.' });
        return;
      }
      res.status(500).json({ error: 'Không thể lưu mật khẩu khóa cổng.' });
      return;
    }

    const token = crypto.randomBytes(32).toString('hex');
    const now = Date.now();
    const record: SessionRecord = {
      token,
      createdAt: now,
      expiresAt: now + SESSION_TTL_MS,
      state: createInitialState(),
    };
    sessions.set(token, record);

    res.status(201).json({
      token,
      masterName: record.state.masterName,
      systemName: record.state.systemName,
      authority: record.state.authority,
      state: record.state,
    });
  });

  app.post('/api/system/enter', (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    if (!isPasscodeConfigured()) {
      res.status(403).json({
        error: 'Chưa thiết lập mật khẩu khóa cổng. Vui lòng tạo mật khẩu trước.',
        needsSetup: true,
      });
      return;
    }

    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const limit = checkRateLimit(ip);
    if (!limit.allowed) {
      res.status(429).json({
        error: `Bạn đã nhập sai quá nhiều lần. Vui lòng thử lại sau ${limit.retrySec} giây.`,
      });
      return;
    }

    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode : '';
    if (!passcode || passcode.length > 64 || !verifyPasscodeConstantTime(passcode)) {
      recordFailedAttempt(ip);
      res.status(401).json({ error: 'Mật khẩu chưa đúng. Vui lòng thử lại.' });
      return;
    }

    clearFailedAttempts(ip);
    const token = crypto.randomBytes(32).toString('hex');
    const now = Date.now();
    const record: SessionRecord = {
      token,
      createdAt: now,
      expiresAt: now + SESSION_TTL_MS,
      state: createInitialState(),
    };
    sessions.set(token, record);

    res.json({
      token,
      masterName: record.state.masterName,
      systemName: record.state.systemName,
      authority: record.state.authority,
      state: record.state,
    });
  });

  app.post('/api/system/logout', (req: Request, res: Response) => {
    const header = req.headers.authorization;
    if (header && header.startsWith('Bearer ')) {
      const token = header.slice('Bearer '.length).trim();
      sessions.delete(token);
    }
    res.json({ ok: true });
  });

  app.get('/api/system/state', requireAuth, (req: AuthedRequest, res: Response) => {
    res.json({ state: req.session!.state });
  });

  app.post('/api/system/cultivate', requireAuth, (req: AuthedRequest, res: Response) => {
    const state = req.session!.state;
    const action = req.body?.action === 'breakthrough' ? 'breakthrough' : 'gather';

    if (action === 'breakthrough') {
      const currentRealm = state.realms[state.realmIndex];
      const nextRealm = state.realms[state.realmIndex + 1];
      if (!nextRealm) {
        res.status(400).json({ error: 'Đã đạt cảnh giới tối cao của Thần Giới.' });
        return;
      }
      if (state.spiritualEnergy < currentRealm.requiredEnergy) {
        res.status(400).json({ error: 'Linh khí chưa đủ để đột phá cảnh giới kế tiếp.' });
        return;
      }
      state.spiritualEnergy -= currentRealm.requiredEnergy;
      state.realmIndex += 1;
      state.spiritStones += 15000;
      state.decrees.unshift({
        id: `decree-${Date.now()}`,
        title: `Đột phá ${nextRealm.name}`,
        category: 'Sắc lệnh',
        content: `Chủ nhân ${state.masterName} đã vượt qua khảo nghiệm và tiến nhập ${nextRealm.name} (${nextRealm.title}).`,
        createdAt: formatTodayVi(),
      });
    } else {
      const equippedBonus = state.artifacts
        .filter((item) => item.equipped)
        .reduce((sum, item) => sum + Math.round(item.power / 25), 0);
      const gain = 650 + equippedBonus;
      state.spiritualEnergy += gain;
      state.spiritStones += 1200;
      state.meditationCount += 1;
    }

    res.json({ state });
  });

  app.post(
    '/api/system/artifacts/:id/toggle',
    requireAuth,
    (req: AuthedRequest, res: Response) => {
      const state = req.session!.state;
      const artifact = state.artifacts.find((item) => item.id === req.params.id);
      if (!artifact) {
        res.status(404).json({ error: 'Không tìm thấy pháp bảo này.' });
        return;
      }
      artifact.equipped = !artifact.equipped;
      res.json({ state });
    }
  );

  app.post(
    '/api/system/techniques/:id/practice',
    requireAuth,
    (req: AuthedRequest, res: Response) => {
      const state = req.session!.state;
      const technique = state.techniques.find((item) => item.id === req.params.id);
      if (!technique) {
        res.status(404).json({ error: 'Không tìm thấy công pháp này.' });
        return;
      }
      if (technique.mastery < technique.maxMastery) {
        technique.mastery = Math.min(technique.maxMastery, technique.mastery + 4);
        state.spiritualEnergy += 320;
      }
      res.json({ state });
    }
  );

  app.post('/api/system/decrees', requireAuth, (req: AuthedRequest, res: Response) => {
    const state = req.session!.state;
    const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
    const content = typeof req.body?.content === 'string' ? req.body.content.trim() : '';
    const rawCategory = req.body?.category;
    const allowedCategories = ['Sắc lệnh', 'Tâm đắc', 'Bí lục'] as const;
    const category = allowedCategories.includes(rawCategory)
      ? (rawCategory as DecreeItem['category'])
      : 'Tâm đắc';

    if (!title || title.length > 80) {
      res.status(400).json({ error: 'Tiêu đề mật thư phải từ 1 đến 80 ký tự.' });
      return;
    }
    if (!content || content.length > 600) {
      res.status(400).json({ error: 'Nội dung mật thư phải từ 1 đến 600 ký tự.' });
      return;
    }

    const decree: DecreeItem = {
      id: `decree-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
      title,
      category,
      content,
      createdAt: formatTodayVi(),
    };
    state.decrees.unshift(decree);
    res.status(201).json({ state, decree });
  });

  app.delete('/api/system/decrees/:id', requireAuth, (req: AuthedRequest, res: Response) => {
    const state = req.session!.state;
    const idx = state.decrees.findIndex((item) => item.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Không tìm thấy mật thư.' });
      return;
    }
    state.decrees.splice(idx, 1);
    res.json({ state });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    const indexHtml = path.join(distPath, 'index.html');
    app.use(express.static(distPath));
    app.use((req, res, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Missing dist/index.html');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Hệ thống Thần Giới đang vận hành tại http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Không thể khởi động máy chủ:', err);
  process.exit(1);
});
