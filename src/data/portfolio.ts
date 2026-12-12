// Portfolio content model and code-managed content taken from the CV.
import cloudCertificate from "@/assets/certificates/cloud-computing.webp.asset.json";
import pythonCertificate from "@/assets/certificates/programming-python.webp.asset.json";
import versionCertificate from "@/assets/certificates/version-control.webp.asset.json";
import fullStackCertificate from "@/assets/certificates/full-stack.webp.asset.json";
import backendCertificate from "@/assets/certificates/backend-capstone.webp.asset.json";

export type DemoKind = "player" | "quran" | "booking" | "cart" | "data" | "iframe" | "none";
export type CodeLanguage = "kotlin" | "tsx" | "python" | "csharp" | "sql" | "json";

export interface Metric {
  label: string;
  value: string;
}
export interface CodeSnippet {
  title: string;
  language: CodeLanguage;
  code: string;
  explanation: string;
}
export interface CaseStudy {
  architecture: string;
  state: string;
  api: string;
  tradeoffs: string;
  performance: string;
}
export interface Project {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  categories: string[];
  tags: string[];
  highlights: string[];
  metrics: Metric[];
  liveUrl: string;
  repoUrl: string;
  playUrl: string;
  demo: DemoKind;
  featured: boolean;
  year: string;
  caseStudy: CaseStudy;
  snippets: CodeSnippet[];
}
export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  current: boolean;
  bullets: string[];
}
export interface Education {
  school: string;
  degree: string;
  location: string;
  period: string;
}
export interface Certification {
  name: string;
  issuer: string;
  year: string;
  url: string;
  imageUrl: string;
  certificateName: string;
}
export interface SkillGroup {
  name: string;
  items: string[];
}
export interface Stat {
  value: string;
  label: string;
}
export interface Service {
  title: string;
  description: string;
}
export interface Profile {
  name: string;
  shortName: string;
  title: string;
  roles: string[];
  tagline: string;
  summary: string;
  email: string;
  phone: string;
  whatsapp: string;
  location: string;
  linkedin: string;
  github: string;
  availability: string;
  photoUrl: string;
  resumeUrl: string;
}
export interface PortfolioContent {
  profile: Profile;
  stats: Stat[];
  services: Service[];
  experience: Experience[];
  projects: Project[];
  skills: SkillGroup[];
  education: Education[];
  certifications: Certification[];
  leadership: string[];
}

export const PROJECT_CATEGORIES = ["Mobile", "Native", "Web", "Backend", "Data"] as const;

export const defaultContent: PortfolioContent = {
  profile: {
    name: "Muhammad Haseeb Safdar",
    shortName: "Haseeb",
    title: "Software Engineer",
    roles: ["Android Developer", "Full-Stack Engineer", "React.js Developer", "Backend Engineer"],
    tagline: "I build fast, reliable Android apps and full-stack web products — from Jetpack Compose screens to REST APIs and databases.",
    summary:
      "Software Engineer with hands-on experience in Android, web, and backend development. Skilled in Kotlin, Jetpack Compose, React.js, Python, Django REST Framework, ASP.NET, and SQL. Experienced in developing mobile and web applications, integrating REST APIs, and working with databases. Eager to contribute to a collaborative team and build reliable, user-friendly software solutions.",
    email: "haseebsafdardev@gmail.com",
    phone: "+92 326 5340643",
    whatsapp: "923265340643",
    location: "Khushab, Punjab, Pakistan",
    linkedin: "https://www.linkedin.com/in/devhaseebsafdar",
    github: "https://github.com/haseebsafdardev",
    availability: "Open to new opportunities",
    photoUrl: "",
    resumeUrl: "",
  },
  stats: [
    { value: "2", label: "Apps on Google Play" },
    { value: "5+", label: "Shipped projects" },
    { value: "4", label: "Meta certifications" },
    { value: "30%", label: "Faster API responses" },
  ],
  services: [
    {
      title: "Native Android",
      description: "Kotlin + Jetpack Compose apps with MVVM, Coroutines, StateFlow, Room and Hilt — built for smooth, modern UX.",
    },
    {
      title: "Web Frontends",
      description: "Responsive, reusable React.js component systems that feel fast and stay maintainable.",
    },
    {
      title: "APIs & Backend",
      description: "RESTful services with ASP.NET, .NET Web API and Django REST Framework over MySQL / SQL Server.",
    },
    {
      title: "Full-Stack Products",
      description: "Connected web applications with sign-in, product catalogs, booking, shopping carts and order management — from interface to database.",
    },
    {
      title: "Firebase & App Integration",
      description: "Firebase Cloud Messaging, media playback, Android platform APIs and third-party integrations that bring useful features into your app.",
    },
    {
      title: "Database & Performance",
      description: "MySQL, SQL Server and SQLite data layers, efficient queries and offline-first Room storage for faster, more reliable applications.",
    },
  ],
  experience: [
    {
      role: "Android Developer",
      company: "GameZay Tech",
      location: "Islamabad",
      period: "July 2026 — Present",
      current: true,
      bullets: [
        "Developed Android applications using Kotlin and Jetpack Compose with modern UI and responsive layouts.",
        "Implemented app functionality using MVVM, Coroutines, StateFlow, Room, and Hilt.",
        "Integrated Android platform APIs and worked on improving application performance and user experience.",
      ],
    },
    {
      role: "Full Stack Developer Intern",
      company: "Developers Hub Corporation",
      location: "Islamabad",
      period: "July 2025 — Aug 2025",
      current: false,
      bullets: [
        "Developed a Full Stack E-Commerce Platform with user authentication, product management, shopping cart, and order processing modules.",
        "Designed and integrated RESTful APIs using ASP.NET.",
        "Built responsive and reusable React.js components to improve user experience.",
        "Optimized backend APIs and database queries, reducing average response times by approximately 30%.",
      ],
    },
  ],
  projects: [
    {
      slug: "vibeplayer",
      title: "VibePlayer",
      tagline: "Video & Music Player for Android",
      summary:
        "A feature-rich video & music player with downloading, playlists, favorites, PiP, background playback and advanced media controls — published on Google Play.",
      categories: ["Mobile", "Native"],
      tags: ["Kotlin", "Jetpack Compose", "Media3/ExoPlayer", "Firebase", "AdMob", "MVVM"],
      highlights: [
        "Playback, downloading, playlists, favorites and advanced media controls.",
        "Google AdMob, Firebase Cloud Messaging and subscription functionality.",
        "Picture-in-Picture, background playback and efficient MediaStore management.",
        "Responsive Compose UI with organized libraries and thumbnail previews.",
      ],
      metrics: [
        { label: "Distribution", value: "Google Play" },
        { label: "Playback", value: "PiP + Background" },
        { label: "Engagement", value: "FCM Push" },
        { label: "Monetization", value: "AdMob + Subs" },
      ],
      liveUrl: "",
      repoUrl: "https://github.com/haseebsafdardev",
      playUrl: "https://play.google.com/store/search?q=Video%20Downloader%20%26%20Player&c=apps",
      demo: "player",
      featured: true,
      year: "2026",
      caseStudy: {
        architecture:
          "Single-activity Compose app following MVVM. A Media3 MediaSessionService owns the ExoPlayer instance so playback survives backgrounding and PiP; UI layers only observe state and send intents.",
        state:
          "Each screen exposes an immutable UiState via StateFlow from its ViewModel. Player state (position, buffering, queue) is bridged from Player.Listener callbacks into a single cold-to-hot flow collected with lifecycle awareness.",
        api:
          "MediaStore queries load local video/audio with paging and content observers; Firebase Cloud Messaging delivers engagement pushes; Google Play Billing handles subscriptions; AdMob is loaded lazily off the main thread.",
        tradeoffs:
          "Chose a service-owned player over a ViewModel-owned one: more boilerplate, but correct behavior for background + PiP. Thumbnails are generated on demand and cached instead of pre-scanning the entire library.",
        performance:
          "Lazy lists with stable keys, Coil thumbnail caching, and MediaStore queries on Dispatchers.IO keep scrolling smooth on large libraries. Ads and analytics initialize after first frame to protect startup time.",
      },
      snippets: [
        {
          title: "PlayerViewModel.kt",
          language: "kotlin",
          explanation:
            "The ViewModel converts ExoPlayer callbacks into a single StateFlow. Compose screens collect it with collectAsStateWithLifecycle, so UI never touches the player directly.",
          code: `@HiltViewModel
class PlayerViewModel @Inject constructor(
    private val player: Player,
) : ViewModel() {

    private val _state = MutableStateFlow(PlayerUiState())
    val state: StateFlow<PlayerUiState> = _state.asStateFlow()

    private val listener = object : Player.Listener {
        override fun onIsPlayingChanged(isPlaying: Boolean) {
            _state.update { it.copy(isPlaying = isPlaying) }
        }
        override fun onMediaItemTransition(item: MediaItem?, reason: Int) {
            _state.update { it.copy(title = item?.mediaMetadata?.title?.toString()) }
        }
    }

    init {
        player.addListener(listener)
        viewModelScope.launch {
            while (isActive) {
                _state.update { it.copy(position = player.currentPosition) }
                delay(500)
            }
        }
    }

    fun togglePlay() = if (player.isPlaying) player.pause() else player.play()

    override fun onCleared() = player.removeListener(listener)
}`,
        },
        {
          title: "PlayerControls.kt",
          language: "kotlin",
          explanation:
            "A stateless Compose control row. State flows down, events flow up — easy to preview, test and reuse in both the full player and the mini player.",
          code: `@Composable
fun PlayerControls(
    state: PlayerUiState,
    onToggle: () -> Unit,
    onSeek: (Long) -> Unit,
    modifier: Modifier = Modifier,
) {
    Column(modifier) {
        Slider(
            value = state.position.toFloat(),
            valueRange = 0f..state.duration.coerceAtLeast(1).toFloat(),
            onValueChange = { onSeek(it.toLong()) },
        )
        IconButton(onClick = onToggle) {
            Icon(
                imageVector = if (state.isPlaying) Icons.Rounded.Pause
                              else Icons.Rounded.PlayArrow,
                contentDescription = null,
            )
        }
    }
}`,
        },
      ],
    },
    {
      slug: "al-quran",
      title: "Al Quran — القرآن الكريم",
      tagline: "Quran reader with Qibla compass, prayer times & Azkar",
      summary:
        "A published Android Quran app with all 114 Surahs, bookmarks, a live Qibla compass, daily prayer times and an Azkar counter — all in a clean, distraction-free experience.",
      categories: ["Mobile", "Native"],
      tags: ["Kotlin", "Jetpack Compose", "Room", "MVVM", "Sensors", "Location"],
      highlights: [
        "All 114 Surahs with fast Surah navigation.",
        "Bookmarks to save and quickly return to important verses.",
        "Qibla compass that points toward the Kaaba using the phone's sensors and location.",
        "Daily prayer times with the next prayer and a live countdown.",
        "Azkar with a tap counter for daily remembrance.",
        "Clean, distraction-free reading layout with Arabic typography.",
      ],
      metrics: [
        { label: "Surahs", value: "114" },
        { label: "Distribution", value: "Google Play" },
        { label: "Data", value: "Offline-first" },
      ],
      liveUrl: "",
      repoUrl: "https://github.com/haseebsafdardev",
      playUrl: "https://play.google.com/store/search?q=Al%20Quran%20%D8%A7%D9%84%D9%82%D8%B1%D8%A2%D9%86%20%D8%A7%D9%84%D9%83%D8%B1%D9%8A%D9%85&c=apps",
      demo: "quran",
      featured: true,
      year: "2026",
      caseStudy: {
        architecture:
          "Offline-first MVVM. Quran text ships with the app and is read through a repository; bookmarks live in a Room database so the app works fully without a network. Qibla, prayer times and Azkar are separate feature modules: the compass combines the device's rotation sensor with the user's location, and prayer times are calculated on-device from location and date.",
        state:
          "Surah list and reader screens expose StateFlow UiState. Bookmarks are exposed as a Flow from Room, so the UI updates instantly when a verse is saved anywhere.",
        api: "No remote API needed — a local data source keeps reading instant and private. Room DAOs expose suspend writes and Flow reads.",
        tradeoffs:
          "Bundling text increases APK size slightly but removes loading states and connectivity issues entirely — the right call for a reading app.",
        performance:
          "LazyColumn with stable keys per ayah, pre-shaped Arabic text styles, and indexed Room queries keep navigation between Surahs instant.",
      },
      snippets: [
        {
          title: "BookmarkDao.kt",
          language: "kotlin",
          explanation:
            "Room exposes bookmarks as a Flow so every screen stays in sync. Upserts make toggling a bookmark idempotent.",
          code: `@Entity(tableName = "bookmarks", primaryKeys = ["surah", "ayah"])
data class Bookmark(
    val surah: Int,
    val ayah: Int,
    val savedAt: Long = System.currentTimeMillis(),
)

@Dao
interface BookmarkDao {
    @Query("SELECT * FROM bookmarks ORDER BY savedAt DESC")
    fun observeAll(): Flow<List<Bookmark>>

    @Upsert
    suspend fun save(bookmark: Bookmark)

    @Query("DELETE FROM bookmarks WHERE surah = :surah AND ayah = :ayah")
    suspend fun remove(surah: Int, ayah: Int)
}`,
        },
        {
          title: "QiblaDirection.kt",
          language: "kotlin",
          explanation:
            "Great-circle bearing from the user's location to the Kaaba. The compass needle is rotated by (qibla − device heading) so it always points toward Makkah.",
          code: `private const val KAABA_LAT = 21.4225
private const val KAABA_LNG = 39.8262

fun qiblaBearing(lat: Double, lng: Double): Double {
    val phi1 = Math.toRadians(lat)
    val phi2 = Math.toRadians(KAABA_LAT)
    val dLng = Math.toRadians(KAABA_LNG - lng)
    val y = sin(dLng) * cos(phi2)
    val x = cos(phi1) * sin(phi2) - sin(phi1) * cos(phi2) * cos(dLng)
    return (Math.toDegrees(atan2(y, x)) + 360) % 360
}

@Composable
fun QiblaNeedle(heading: Float, qibla: Double) {
    val rotation by animateFloatAsState((qibla - heading).toFloat(), label = "needle")
    Icon(painterResource(R.drawable.needle), null, Modifier.rotate(rotation))
}`,
        },
      ],
    },
    {
      slug: "online-quran-tutor",
      title: "Online Quran Tutor",
      tagline: "Final Year Project · Secure tutoring platform",
      summary:
        "A secure online Quran tutoring platform with role-based access for Tutors, Parents and Students, live WebRTC sessions, scheduling, booking and parental monitoring.",
      categories: ["Web", "Backend"],
      tags: ["React.js", "ASP.NET", "MySQL", "WebRTC", "REST APIs"],
      highlights: [
        "Role-based access control for Tutors, Parents and Students with secure REST APIs.",
        "Scheduling and session booking for online learning.",
        "Parental monitoring features and live WebRTC classes.",
      ],
      metrics: [
        { label: "User roles", value: "3 (RBAC)" },
        { label: "Live classes", value: "WebRTC" },
        { label: "Stack", value: "React + .NET" },
      ],
      liveUrl: "",
      repoUrl: "https://github.com/haseebsafdardev",
      playUrl: "",
      demo: "booking",
      featured: true,
      year: "2026",
      caseStudy: {
        architecture:
          "React SPA talking to an ASP.NET Web API over REST, MySQL for persistence, and a signaling endpoint for peer-to-peer WebRTC video between tutor and student.",
        state:
          "Server state (sessions, bookings) is fetched per route and cached; ephemeral call state (peer connection, media tracks) lives in a dedicated custom hook so components stay declarative.",
        api: "JWT-secured REST endpoints with role policies (Tutor / Parent / Student). Booking endpoints validate slot availability server-side to prevent double booking.",
        tradeoffs:
          "Peer-to-peer WebRTC keeps latency low and server costs near zero, at the cost of needing TURN fallback for strict networks.",
        performance:
          "Route-level code splitting, debounced availability queries and indexed slot lookups in MySQL keep booking snappy.",
      },
      snippets: [
        {
          title: "useWebRTC.ts",
          language: "tsx",
          explanation:
            "A custom hook that hides RTCPeerConnection details. Components just get local/remote streams and a start() function.",
          code: `export function useWebRTC(signal: Signaling) {
  const pc = useRef<RTCPeerConnection>();
  const [local, setLocal] = useState<MediaStream | null>(null);
  const [remote, setRemote] = useState<MediaStream | null>(null);

  const start = useCallback(async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
    setLocal(stream);

    const conn = new RTCPeerConnection({ iceServers: [{ urls: "stun:stun.l.google.com:19302" }] });
    stream.getTracks().forEach((t) => conn.addTrack(t, stream));
    conn.ontrack = (e) => setRemote(e.streams[0]);
    conn.onicecandidate = (e) => e.candidate && signal.send({ type: "ice", candidate: e.candidate });

    const offer = await conn.createOffer();
    await conn.setLocalDescription(offer);
    signal.send({ type: "offer", sdp: offer });
    pc.current = conn;
  }, [signal]);

  useEffect(() => () => pc.current?.close(), []);
  return { local, remote, start };
}`,
        },
        {
          title: "SessionsController.cs",
          language: "csharp",
          explanation:
            "Role policies guard every endpoint. Booking is validated on the server so two students can never take the same slot.",
          code: `[ApiController]
[Route("api/sessions")]
public class SessionsController : ControllerBase
{
    private readonly ISessionService _sessions;
    public SessionsController(ISessionService sessions) => _sessions = sessions;

    [HttpPost("book")]
    [Authorize(Roles = "Student,Parent")]
    public async Task<IActionResult> Book(BookSessionDto dto)
    {
        if (!await _sessions.IsSlotFree(dto.TutorId, dto.StartsAt))
            return Conflict("Slot already booked");

        var session = await _sessions.Book(User.GetUserId(), dto);
        return CreatedAtAction(nameof(Get), new { id = session.Id }, session);
    }
}`,
        },
      ],
    },
    {
      slug: "ecommerce-platform",
      title: "Full-Stack E-Commerce Platform",
      tagline: "Developers Hub internship build",
      summary:
        "An e-commerce platform with authentication, product management, shopping cart and order processing — React.js frontend with an ASP.NET REST API.",
      categories: ["Web", "Backend"],
      tags: ["React.js", "ASP.NET", ".NET Web API", "SQL Server", "REST APIs"],
      highlights: [
        "User authentication, product management, shopping cart and order processing modules.",
        "RESTful APIs designed and integrated with ASP.NET.",
        "Reusable, responsive React.js component library.",
        "Optimized API + database queries for ~30% faster average responses.",
      ],
      metrics: [
        { label: "API response time", value: "~30% faster" },
        { label: "Modules", value: "Auth · Catalog · Cart · Orders" },
        { label: "Database", value: "SQL Server" },
      ],
      liveUrl: "",
      repoUrl: "https://github.com/haseebsafdardev",
      playUrl: "",
      demo: "cart",
      featured: false,
      year: "2025",
      caseStudy: {
        architecture:
          "Layered ASP.NET Web API (controllers → services → repositories) backed by SQL Server, consumed by a component-driven React SPA.",
        state:
          "Cart state is managed with a reducer + context so add/remove/quantity logic is pure and testable; server data is refetched after mutations.",
        api: "REST endpoints for auth, products, cart and orders with DTO validation and consistent error envelopes.",
        tradeoffs:
          "Kept the cart client-side until checkout to reduce chatty writes, syncing only on login and order placement.",
        performance:
          "Added indexes on hot lookup columns, replaced N+1 queries with projected joins, and paginated product listings — cutting average response times by roughly 30%.",
      },
      snippets: [
        {
          title: "useCart.ts",
          language: "tsx",
          explanation:
            "A pure reducer drives the cart. Because it has no side effects, every cart rule can be unit-tested in isolation.",
          code: `type Item = { id: string; price: number; qty: number };
type Action =
  | { type: "add"; item: Omit<Item, "qty"> }
  | { type: "remove"; id: string }
  | { type: "qty"; id: string; qty: number };

function cartReducer(items: Item[], action: Action): Item[] {
  switch (action.type) {
    case "add": {
      const hit = items.find((i) => i.id === action.item.id);
      return hit
        ? items.map((i) => (i.id === hit.id ? { ...i, qty: i.qty + 1 } : i))
        : [...items, { ...action.item, qty: 1 }];
    }
    case "remove":
      return items.filter((i) => i.id !== action.id);
    case "qty":
      return items.map((i) => (i.id === action.id ? { ...i, qty: Math.max(1, action.qty) } : i));
  }
}

export function useCart() {
  const [items, dispatch] = useReducer(cartReducer, []);
  const total = useMemo(() => items.reduce((s, i) => s + i.price * i.qty, 0), [items]);
  return { items, total, dispatch };
}`,
        },
      ],
    },
    {
      slug: "heart-disease-data",
      title: "Heart Disease Prediction",
      tagline: "Data cleaning & EDA",
      summary:
        "Cleaned and preprocessed a heart disease dataset with Pandas and NumPy, followed by exploratory data analysis and feature engineering.",
      categories: ["Data"],
      tags: ["Python", "Pandas", "NumPy", "EDA"],
      highlights: [
        "Cleaned and preprocessed raw clinical data.",
        "Exploratory data analysis (EDA) to surface correlations.",
        "Feature engineering to prepare data for modeling.",
      ],
      metrics: [
        { label: "Pipeline", value: "Clean → EDA → Features" },
        { label: "Tools", value: "Pandas · NumPy" },
      ],
      liveUrl: "",
      repoUrl: "https://github.com/haseebsafdardev",
      playUrl: "",
      demo: "data",
      featured: false,
      year: "2025",
      caseStudy: {
        architecture: "A reproducible notebook pipeline: load → validate → clean → explore → engineer features → export.",
        state: "Each step is a pure function over a DataFrame, so the pipeline can be re-run end to end from raw data.",
        api: "Pandas for tabular transforms, NumPy for vectorized numeric operations.",
        tradeoffs: "Median imputation for skewed numeric columns over mean, to stay robust against outliers.",
        performance: "Vectorized operations instead of row loops keep the full pipeline running in seconds.",
      },
      snippets: [
        {
          title: "clean.py",
          language: "python",
          explanation: "Small, composable cleaning steps chained with .pipe() keep the pipeline readable and re-runnable.",
          code: `import numpy as np
import pandas as pd

def drop_duplicates(df: pd.DataFrame) -> pd.DataFrame:
    return df.drop_duplicates()

def impute_numeric(df: pd.DataFrame) -> pd.DataFrame:
    num = df.select_dtypes(include=np.number).columns
    df[num] = df[num].fillna(df[num].median())
    return df

def clip_outliers(df: pd.DataFrame, col: str) -> pd.DataFrame:
    q1, q3 = df[col].quantile([0.25, 0.75])
    iqr = q3 - q1
    df[col] = df[col].clip(q1 - 1.5 * iqr, q3 + 1.5 * iqr)
    return df

clean = (
    pd.read_csv("heart.csv")
      .pipe(drop_duplicates)
      .pipe(impute_numeric)
      .pipe(clip_outliers, "chol")
)`,
        },
      ],
    },
  ],
  skills: [
    {
      name: "Android",
      items: ["Kotlin", "Jetpack Compose", "Android SDK", "MVVM", "Coroutines", "StateFlow", "Hilt", "Room", "Firebase", "Media3/ExoPlayer"],
    },
    { name: "Backend", items: ["Python", "Django REST Framework", "ASP.NET", ".NET Web API", "REST APIs"] },
    { name: "Web", items: ["React.js", "JavaScript", "HTML5", "CSS3", "Full-Stack Development"] },
    { name: "Databases", items: ["MySQL", "SQL Server", "SQLite"] },
    { name: "Collaboration", items: ["Git", "GitHub", "Agile", "Project Management", "Jira"] },
    {
      name: "Tools",
      items: ["Android Studio", "Visual Studio", "VS Code", "Postman", "Firebase", "Katalon", "Figma", "Jenkins", "MS Office"],
    },
  ],
  education: [
    {
      school: "PMAS Arid Agriculture University",
      degree: "Bachelor of Software Engineering",
      location: "Rawalpindi, Pakistan",
      period: "Oct 2022 — June 2026",
    },
    {
      school: "Fauji Foundation College",
      degree: "FSc Pre-Engineering",
      location: "Naushera, Pakistan",
      period: "June 2020 — June 2022",
    },
  ],
  certifications: [
    { name: "Full-Stack Developer Professional Certificate", certificateName: "The Full Stack", issuer: "Meta · Coursera", year: "2026", url: "https://coursera.org/verify/IYD6HV3MKZ31", imageUrl: fullStackCertificate.url },
    { name: "Back-End Developer Professional Certificate", certificateName: "Back-End Developer Capstone", issuer: "Meta · Coursera", year: "2026", url: "https://coursera.org/verify/9V9ACYVZ2WZI", imageUrl: backendCertificate.url },
    { name: "Programming in Python", certificateName: "Programming in Python", issuer: "Meta · Coursera", year: "2026", url: "https://coursera.org/verify/7T7CU5U3Y1P5", imageUrl: pythonCertificate.url },
    { name: "Version Control (Git & GitHub)", certificateName: "Version Control", issuer: "Meta · Coursera", year: "2026", url: "https://coursera.org/verify/GGAKH0CVX1LO", imageUrl: versionCertificate.url },
    { name: "Cloud Computing", certificateName: "Cloud Computing", issuer: "DigiSkills", year: "2026", url: "https://digiskills.pk/verify", imageUrl: cloudCertificate.url },
  ],
  leadership: [
    "Coordinated technical events, student outreach, and registrations as a member of the Software Engineering Society (BIIT).",
    "Participated in blood donation drives and community service initiatives.",
  ],
};

export interface ProjectFilter {
  category: string; // "All" or a category
  tag: string | null;
  query: string;
}

export function filterProjects(projects: Project[], f: ProjectFilter): Project[] {
  const q = f.query.trim().toLowerCase();
  return projects.filter((p) => {
    if (f.category !== "All" && !p.categories.includes(f.category)) return false;
    if (f.tag && !p.tags.includes(f.tag)) return false;
    if (q) {
      const hay = [p.title, p.tagline, p.summary, ...p.tags, ...p.categories].join(" ").toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function allTags(projects: Project[]): string[] {
  const set = new Set<string>();
  projects.forEach((p) => p.tags.forEach((t) => set.add(t)));
  return [...set].sort((a, b) => a.localeCompare(b));
}
