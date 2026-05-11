import { useState } from "react";

const NAV = [
  { id: 1, icon: "📊", label: "Introduction", short: "Intro" },
  { id: 2, icon: "🔍", label: "EDA for Time Series", short: "EDA" },
  { id: 3, icon: "📦", label: "Dataset Recommendations", short: "Datasets" },
  { id: 4, icon: "📈", label: "ARIMA", short: "ARIMA" },
  { id: 5, icon: "🧠", label: "CNN for Time Series", short: "CNN" },
  { id: 6, icon: "〰️", label: "Frequency Domain", short: "FFT" },
  { id: 7, icon: "🌊", label: "Wavelet Analysis", short: "Wavelet" },
  { id: 8, icon: "⚡", label: "Transformer", short: "Transformer" },
  { id: 9, icon: "📋", label: "Comparison Table", short: "Compare" },
  { id: 10, icon: "🗺️", label: "Project Roadmap", short: "Roadmap" },
  { id: 11, icon: "🏆", label: "Kaggle Strategy", short: "Kaggle" },
  { id: 12, icon: "💻", label: "Implementation", short: "Code" },
  { id: 13, icon: "🎤", label: "Interview Q&A", short: "Interview" },
  { id: 14, icon: "🔬", label: "Research Ideas", short: "Research" },
];

const TAG = ({ c, children }) => {
  const colors = {
    blue: { bg: "#1e3a5f", text: "#7ec8e3" },
    green: { bg: "#1a3a2a", text: "#6fcf97" },
    red: { bg: "#3a1a1a", text: "#eb5757" },
    amber: { bg: "#3a2a0a", text: "#f2c94c" },
    purple: { bg: "#2a1a3a", text: "#bb86fc" },
    teal: { bg: "#0a2a2a", text: "#56ccf2" },
    gray: { bg: "#2a2a2a", text: "#aaa" },
  };
  const s = colors[c] || colors.gray;
  return (
    <span style={{ background: s.bg, color: s.text, borderRadius: 4, padding: "2px 8px", fontSize: 12, fontWeight: 500, display: "inline-block", margin: "2px 3px" }}>
      {children}
    </span>
  );
};

const Card = ({ title, children, accent }) => (
  <div style={{ background: "#1a1a2e", border: `1px solid ${accent || "#2a3a5a"}`, borderRadius: 10, padding: "1.2rem", marginBottom: "1rem" }}>
    {title && <div style={{ fontSize: 14, fontWeight: 600, color: "#7ec8e3", marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>{title}</div>}
    {children}
  </div>
);

const CodeBlock = ({ code, lang = "python" }) => (
  <div style={{ background: "#0d0d1a", border: "1px solid #1e2e4a", borderRadius: 8, padding: "1rem", overflowX: "auto", margin: "10px 0" }}>
    <div style={{ color: "#555", fontSize: 11, marginBottom: 6 }}>{lang}</div>
    <pre style={{ margin: 0, fontFamily: "monospace", fontSize: 13, color: "#c9d1d9", lineHeight: 1.6, whiteSpace: "pre-wrap" }}>{code}</pre>
  </div>
);

const H2 = ({ children }) => (
  <h2 style={{ color: "#e8e8f0", fontSize: 22, fontWeight: 700, margin: "0 0 1.2rem", borderBottom: "2px solid #2a3a6a", paddingBottom: "0.5rem" }}>{children}</h2>
);

const H3 = ({ children }) => (
  <h3 style={{ color: "#7ec8e3", fontSize: 16, fontWeight: 600, margin: "1.2rem 0 0.5rem" }}>{children}</h3>
);

const P = ({ children }) => (
  <p style={{ color: "#b0b8cc", lineHeight: 1.75, margin: "0.5rem 0", fontSize: 15 }}>{children}</p>
);

const Tip = ({ icon = "💡", children }) => (
  <div style={{ background: "#0d2040", border: "1px solid #1e4070", borderRadius: 8, padding: "0.8rem 1rem", margin: "0.8rem 0", display: "flex", gap: 10, alignItems: "flex-start" }}>
    <span>{icon}</span>
    <span style={{ color: "#90b8d8", fontSize: 14, lineHeight: 1.65 }}>{children}</span>
  </div>
);

const Warn = ({ children }) => (
  <div style={{ background: "#2a1800", border: "1px solid #5a3800", borderRadius: 8, padding: "0.8rem 1rem", margin: "0.8rem 0" }}>
    <span style={{ color: "#f2c94c", fontSize: 13 }}>⚠️ {children}</span>
  </div>
);

const Grid = ({ children, cols = 2 }) => (
  <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 12, margin: "0.8rem 0" }}>{children}</div>
);

const Pill = ({ label, value, c = "blue" }) => {
  const colors = { blue: "#7ec8e3", green: "#6fcf97", amber: "#f2c94c", red: "#eb5757", purple: "#bb86fc" };
  return (
    <div style={{ background: "#16213e", border: "1px solid #2a3a5a", borderRadius: 8, padding: "0.7rem", textAlign: "center" }}>
      <div style={{ color: colors[c] || colors.blue, fontSize: 20, fontWeight: 700 }}>{value}</div>
      <div style={{ color: "#888", fontSize: 12, marginTop: 2 }}>{label}</div>
    </div>
  );
};

// ─── SECTIONS ───────────────────────────────────────────────────────

function S1() {
  const [expanded, setExpanded] = useState(null);
  const concepts = [
    {
      id: "stationary", title: "Stationary vs Non-Stationary", icon: "📉",
      body: "Series is stationary when mean, variance, and autocovariance are constant over time. Non-stationary series have trends or changing variance. ARIMA requires stationarity — apply differencing to convert.",
      math: "E[Xₜ] = μ (constant mean)\nVar(Xₜ) = σ² (constant variance)\nCov(Xₜ, Xₜ₊ₖ) depends on lag k only"
    },
    {
      id: "trend", title: "Trend", icon: "📈",
      body: "Long-term upward or downward direction in data. Stock prices, global temperature, and population all exhibit trends. Trend makes series non-stationary — remove by differencing or detrending.",
      math: "Xₜ = Tₜ + Sₜ + Cₜ + εₜ\nwhere Tₜ = trend component"
    },
    {
      id: "seasonality", title: "Seasonality", icon: "🌊",
      body: "Regular, predictable patterns repeating at fixed intervals. Retail sales spike every December. Electricity demand peaks daily at 6pm. Seasonality period is known and constant.",
      math: "Sₜ = Sₜ₋ₘ (period = m)\ne.g. weekly: m=7, monthly: m=12"
    },
    {
      id: "cyclic", title: "Cyclic Patterns", icon: "♻️",
      body: "Long-term fluctuations occurring at irregular intervals, unlike seasonality. Economic business cycles (recession/expansion) last years. Not fixed-period — hard to predict. Distinguished from seasonality by irregular duration.",
      math: "Cycle duration varies — no fixed period\nTypically > 2 years for economic cycles"
    },
    {
      id: "autocorr", title: "Autocorrelation (ACF)", icon: "🔗",
      body: "Correlation of a time series with its own lagged values. ACF plot shows correlation at each lag. Key for identifying MA(q) order — ACF cuts off after lag q in pure MA processes. Slowly decaying ACF = non-stationary.",
      math: "ρ(k) = Cov(Xₜ, Xₜ₋ₖ) / Var(Xₜ)\nACF plot: ρ(k) vs k"
    },
    {
      id: "pacf", title: "Partial Autocorrelation (PACF)", icon: "✂️",
      body: "Correlation between Xₜ and Xₜ₋ₖ with intermediate lags removed. Key for identifying AR(p) order — PACF cuts off after lag p in pure AR processes. Complements ACF for ARIMA parameter selection.",
      math: "φ(k,k) = Corr(Xₜ - P̂(Xₜ|Xₜ₋₁…Xₜ₋ₖ₊₁), Xₜ₋ₖ - P̂(Xₜ₋ₖ|Xₜ₋₁…Xₜ₋ₖ₊₁))"
    },
    {
      id: "noise", title: "Noise", icon: "📡",
      body: "Random, unpredictable component (residual after removing trend, seasonality, cycles). White noise: zero mean, constant variance, zero autocorrelation. If residuals look like white noise — your model captured everything it could.",
      math: "εₜ ~ WN(0, σ²)\nE[εₜ] = 0, Var(εₜ) = σ², Cov(εₜ, εₛ) = 0 ∀t≠s"
    },
    {
      id: "holiday", title: "Holiday Effects", icon: "🎄",
      body: "Irregular spikes caused by calendar events — Christmas sales, Lunar New Year, Black Friday, national elections. Cannot be captured by regular seasonality. Need special regressors or dummy variables in the model.",
      math: "Xₜ = model(t) + β·Iₜ_holiday + εₜ\nwhere Iₜ = 1 if holiday, 0 otherwise"
    },
  ];

  const usecases = [
    { name: "Stock Price", tags: ["non-stationary", "trend", "volatile", "financial"] },
    { name: "Weather / Temperature", tags: ["seasonal", "cyclic", "stationary after diff"] },
    { name: "ECG / EEG", tags: ["non-stationary", "biomedical", "high-frequency"] },
    { name: "Traffic Flow", tags: ["seasonal", "holiday effects", "multivariate"] },
    { name: "Energy Consumption", tags: ["seasonal", "trend", "multivariate"] },
    { name: "Cryptocurrency", tags: ["highly volatile", "non-stationary", "fat tails"] },
    { name: "Sensor / IoT Data", tags: ["anomaly prone", "multivariate", "real-time"] },
    { name: "Audio Signal", tags: ["high-frequency", "frequency domain", "non-stationary"] },
  ];

  return (
    <div>
      <H2>📊 Section 1: Introduction to Time Series</H2>
      <P>
        A <strong style={{ color: "#7ec8e3" }}>time series</strong> is a sequence of data points indexed in time order, measured at equally-spaced intervals. Unlike i.i.d. datasets, observations in time series are <em>temporally dependent</em> — what happened yesterday predicts today.
      </P>
      <Tip>🔑 Core intuition: "Observations closer in time are more closely related than those further apart." — This is the stochastic process assumption that underlies all time series models.</Tip>

      <H3>Core Decomposition: Any time series = Trend + Seasonality + Cycle + Noise</H3>
      <div style={{ background: "#0d1a2e", borderRadius: 8, padding: "1rem", fontFamily: "monospace", fontSize: 14, color: "#7ec8e3", margin: "0.8rem 0" }}>
        Xₜ = Tₜ + Sₜ + Cₜ + εₜ &nbsp;&nbsp; (Additive)<br />
        Xₜ = Tₜ × Sₜ × Cₜ × εₜ &nbsp;&nbsp; (Multiplicative — when variance grows with level)
      </div>

      <H3>Key Concepts (click to expand)</H3>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        {concepts.map(c => (
          <div key={c.id}
            onClick={() => setExpanded(expanded === c.id ? null : c.id)}
            style={{ background: expanded === c.id ? "#1e2e5a" : "#16213e", border: `1px solid ${expanded === c.id ? "#5a7ae3" : "#2a3a5a"}`, borderRadius: 8, padding: "0.8rem", cursor: "pointer", transition: "all 0.2s" }}>
            <div style={{ fontWeight: 600, color: "#e8e8f0", marginBottom: 4 }}>{c.icon} {c.title}</div>
            {expanded === c.id && (
              <div>
                <P>{c.body}</P>
                <div style={{ background: "#0d0d1a", borderRadius: 6, padding: "0.6rem", fontFamily: "monospace", fontSize: 12, color: "#bb86fc", marginTop: 8, whiteSpace: "pre-line" }}>{c.math}</div>
              </div>
            )}
            {expanded !== c.id && <div style={{ color: "#666", fontSize: 12 }}>Click to expand ▸</div>}
          </div>
        ))}
      </div>

      <H3>Real-World Use Cases by Domain</H3>
      <Grid cols={2}>
        {usecases.map(u => (
          <div key={u.name} style={{ background: "#16213e", border: "1px solid #2a3a5a", borderRadius: 8, padding: "0.8rem" }}>
            <div style={{ fontWeight: 600, color: "#e0e0f0", marginBottom: 6, fontSize: 14 }}>{u.name}</div>
            <div>{u.tags.map(t => <TAG key={t} c="blue">{t}</TAG>)}</div>
          </div>
        ))}
      </Grid>

      <H3>Temporal Dependency vs. Lag</H3>
      <Card>
        <P><strong style={{ color: "#6fcf97" }}>Time lag (k)</strong>: How far back you look. Lag-1 = yesterday, Lag-7 = same day last week.</P>
        <P><strong style={{ color: "#6fcf97" }}>Temporal dependency</strong>: The statistical relationship between Xₜ and Xₜ₋ₖ. This is what all time series models exploit.</P>
        <P><strong style={{ color: "#6fcf97" }}>Key insight</strong>: If autocorrelation drops quickly → short memory (AR or MA model). If it decays slowly → long memory (fractional ARIMA or Transformers needed).</P>
      </Card>
    </div>
  );
}

function S2() {
  const steps = [
    {
      step: "1. Visualization", color: "#7ec8e3",
      items: [
        { name: "Line Plot", why: "First look — spot trends, seasonality, outliers", pitfall: "Don't forget to set proper time index" },
        { name: "Rolling Mean/Std", why: "Detect non-stationarity: rising mean = trend, rising std = heteroscedasticity", pitfall: "Window size matters — too small = noisy, too large = misses local patterns" },
        { name: "Lag Plot", why: "Scatter Xₜ vs Xₜ₋ₖ — if linear, strong autocorrelation at lag k", pitfall: "Check multiple lags, not just lag-1" },
        { name: "Seasonal Decomposition", why: "STL or classical decomposition separates trend, seasonal, residual", pitfall: "Additive vs multiplicative — choose based on whether variance grows with level" },
      ]
    },
    {
      step: "2. Stationarity Tests", color: "#6fcf97",
      items: [
        { name: "ADF Test (Augmented Dickey-Fuller)", why: "H₀: unit root (non-stationary). p < 0.05 → reject → stationary", pitfall: "Low power with short series. Sensitive to lag selection." },
        { name: "KPSS Test", why: "H₀: stationary. p < 0.05 → reject → non-stationary. Use with ADF for confirmation", pitfall: "Use both ADF + KPSS. If ADF says stationary but KPSS disagrees → difference of opinion" },
      ]
    },
    {
      step: "3. Correlation Analysis", color: "#bb86fc",
      items: [
        { name: "ACF (Autocorrelation Function)", why: "Identify MA(q) order — ACF cuts off at lag q", pitfall: "Don't confuse significant lags with seasonality lags" },
        { name: "PACF (Partial Autocorrelation)", why: "Identify AR(p) order — PACF cuts off at lag p", pitfall: "Run on stationary series only — difference first if needed" },
      ]
    },
    {
      step: "4. Frequency Analysis", color: "#f2c94c",
      items: [
        { name: "FFT / Periodogram", why: "Reveal dominant frequencies — peaks = seasonal periods", pitfall: "Leakage effect if signal doesn't fit integer periods" },
        { name: "Spectrogram", why: "FFT over sliding windows — how frequencies change over time", pitfall: "Window size = resolution trade-off: wide window = fine frequency, poor time resolution" },
      ]
    },
    {
      step: "5. Data Quality", color: "#f2994a",
      items: [
        { name: "Missing Values", why: "Time series cannot have gaps for most models", pitfall: "Don't use sklearn's SimpleImputer — it ignores temporal order. Use interpolation." },
        { name: "Outlier Detection", why: "Outliers corrupt model parameters", pitfall: "Domain-dependent: an outlier in sensor data might be a real anomaly worth keeping" },
      ]
    },
  ];

  return (
    <div>
      <H2>🔍 Section 2: EDA for Time Series</H2>
      <Tip>EDA for time series is fundamentally different from tabular data EDA. The goal is to understand temporal structure, not just distributions.</Tip>

      {steps.map(s => (
        <div key={s.step} style={{ marginBottom: "1.5rem" }}>
          <div style={{ color: s.color, fontWeight: 700, fontSize: 16, marginBottom: 8, borderLeft: `3px solid ${s.color}`, paddingLeft: 10 }}>{s.step}</div>
          {s.items.map(item => (
            <div key={item.name} style={{ background: "#16213e", border: "1px solid #2a3a5a", borderRadius: 8, padding: "0.8rem", marginBottom: 8 }}>
              <div style={{ fontWeight: 600, color: "#e8e8f0", marginBottom: 4 }}>{item.name}</div>
              <div style={{ color: "#90b8d8", fontSize: 13, marginBottom: 4 }}>✓ Why: {item.why}</div>
              <div style={{ color: "#f2994a", fontSize: 13 }}>⚠ Pitfall: {item.pitfall}</div>
            </div>
          ))}
        </div>
      ))}

      <H3>Feature Engineering Cheatsheet</H3>
      <CodeBlock code={`import pandas as pd
import numpy as np

df = pd.read_csv('data.csv', parse_dates=['date'], index_col='date')
ts = df['value']

# ── Lag Features ──────────────────────────────────────
for lag in [1, 7, 14, 30]:
    df[f'lag_{lag}'] = ts.shift(lag)

# ── Rolling Statistics ─────────────────────────────────
for w in [7, 14, 30]:
    df[f'rolling_mean_{w}'] = ts.rolling(w).mean()
    df[f'rolling_std_{w}']  = ts.rolling(w).std()
    df[f'rolling_max_{w}']  = ts.rolling(w).max()
    df[f'rolling_min_{w}']  = ts.rolling(w).min()

# ── Datetime Features ──────────────────────────────────
df['hour']       = ts.index.hour
df['dayofweek']  = ts.index.dayofweek
df['month']      = ts.index.month
df['quarter']    = ts.index.quarter
df['is_weekend'] = (ts.index.dayofweek >= 5).astype(int)

# ── Fourier Features (capture seasonality) ────────────
def fourier_features(index, period, n_terms):
    t = np.arange(len(index))
    feats = {}
    for k in range(1, n_terms + 1):
        feats[f'sin_{period}_{k}'] = np.sin(2*np.pi*k*t/period)
        feats[f'cos_{period}_{k}'] = np.cos(2*np.pi*k*t/period)
    return pd.DataFrame(feats, index=index)

df = df.join(fourier_features(df.index, period=365.25, n_terms=3))

# ── Stationarity Test ──────────────────────────────────
from statsmodels.tsa.stattools import adfuller, kpss
adf_stat, p_adf, *_ = adfuller(ts.dropna())
kpss_stat, p_kpss, *_ = kpss(ts.dropna())
print(f"ADF p={p_adf:.4f}, KPSS p={p_kpss:.4f}")`} />

      <H3>Train/Test Split for Time Series</H3>
      <Warn>NEVER use random shuffle splits on time series — this leaks future data into training!</Warn>
      <CodeBlock code={`# ── Correct: Time-based split ─────────────────────────
split = int(len(ts) * 0.8)
train, test = ts[:split], ts[split:]

# ── Walk-Forward Validation (best practice) ────────────
from sklearn.model_selection import TimeSeriesSplit
tscv = TimeSeriesSplit(n_splits=5, gap=0)
for fold, (train_idx, val_idx) in enumerate(tscv.split(ts)):
    tr, val = ts.iloc[train_idx], ts.iloc[val_idx]
    # Train model on tr, evaluate on val

# ── Sliding Window Dataset Construction ───────────────
def create_sequences(data, lookback=30, horizon=7):
    X, y = [], []
    for i in range(len(data) - lookback - horizon + 1):
        X.append(data[i:i+lookback])
        y.append(data[i+lookback:i+lookback+horizon])
    return np.array(X), np.array(y)`} />
    </div>
  );
}

function S3() {
  const datasets = [
    {
      method: "ARIMA", color: "#7ec8e3",
      recs: [
        { name: "Air Passengers Dataset", link: "kaggle.com/datasets/rakannimer/air-passengers", domain: "Aviation", type: "Univariate Forecasting", why: "Classic monthly seasonal data (1949-1960). Multiplicative seasonality, trend. Perfect for SARIMA.", freq: "Monthly", size: "144 rows", eda: "Rolling mean, ADF test, seasonal decomposition", metrics: "MAPE, RMSE" },
        { name: "Superstore Sales", link: "kaggle.com/competitions/m5-forecasting-accuracy", domain: "Retail", type: "Hierarchical Forecasting", why: "Strong weekly/monthly seasonality. Holiday effects (Black Friday). Multi-category.", freq: "Daily", size: "~1,900 rows", eda: "ACF/PACF, holiday dummy analysis", metrics: "WRMSSE" },
      ]
    },
    {
      method: "CNN for Time Series", color: "#6fcf97",
      recs: [
        { name: "UCI HAR (Human Activity Recognition)", link: "kaggle.com/datasets/uciml/human-activity-recognition-with-smartphones", domain: "Wearables", type: "Classification", why: "6-class activity classification from 3-axis accelerometer/gyroscope. Local patterns (steps, turns) → perfect for 1D CNN kernels.", freq: "50 Hz", size: "10,299 windows × 561 features", eda: "Per-class signal visualization, FFT per axis", metrics: "Accuracy, F1" },
        { name: "MIT-BIH ECG Arrhythmia", link: "kaggle.com/datasets/shayanfazeli/heartbeat", domain: "Medical", type: "Anomaly Classification", why: "Beat-level arrhythmia detection. Waveform shape is key — CNN kernels learn QRS complex patterns.", freq: "125 Hz", size: "109,446 samples × 187 timesteps", eda: "Class distribution, average waveform per class", metrics: "Recall (critical for medical)" },
      ]
    },
    {
      method: "Spectral Density / FFT", color: "#f2c94c",
      recs: [
        { name: "VSID Vehicle Sound Dataset", link: "kaggle.com/datasets/vishwakarmarhl/vehicle-sound-dataset", domain: "Audio/Industrial", type: "Audio Classification", why: "Engine sounds have distinct frequency signatures. FFT features naturally separate vehicle types.", freq: "22050 Hz", size: "~4000 audio clips", eda: "Spectrogram, dominant frequency extraction", metrics: "Accuracy" },
        { name: "NOAA Global Climate Data", link: "kaggle.com/datasets/noaa/noaa-global-surface-summary-of-day", domain: "Climate", type: "Periodicity Analysis", why: "Stationary after detrending. Clear seasonal (annual) and diurnal frequencies in FFT.", freq: "Daily", size: "Millions of rows", eda: "Periodogram, FFT peaks, spectrogram", metrics: "MAE, spectral coherence" },
      ]
    },
    {
      method: "Wavelet Analysis", color: "#bb86fc",
      recs: [
        { name: "PhysioNet EEG Motor Imagery", link: "kaggle.com/datasets/broach/button-tone-sz", domain: "Neuroscience", type: "BCI Classification", why: "EEG is non-stationary. Wavelets capture frequency changes over time (delta, theta, alpha, beta bands). Scalogram → CNN pipeline.", freq: "160 Hz", size: "109 subjects, 64 channels", eda: "Scalogram, band-power analysis, channel correlation", metrics: "Accuracy, kappa" },
        { name: "STEAD Seismic Dataset", link: "kaggle.com/datasets/stead-seismic", domain: "Geophysics", type: "Event Detection", why: "Seismic P/S wave detection. Non-stationary bursts. Haar wavelet excellent for detecting arrival times.", freq: "100 Hz", size: "1.2M waveforms", eda: "Wavelet decomposition, energy per band", metrics: "F1, detection delay" },
      ]
    },
    {
      method: "Transformer (Long-range)", color: "#f2994a",
      recs: [
        { name: "ETT (Electricity Transformer Temp)", link: "github.com/zhouhaoyi/ETDataset", domain: "Energy", type: "Multivariate Forecasting", why: "Official benchmark for Informer/Autoformer/PatchTST. Long-range (720 steps). 7 features including load and temperature.", freq: "15min / Hourly", size: "17,420 rows × 7 cols", eda: "Cross-correlation matrix, seasonal decomposition per feature", metrics: "MSE, MAE at horizons 96/192/336/720" },
        { name: "Jena Climate Dataset", link: "kaggle.com/datasets/mnassrib/jena-climate", domain: "Meteorology", type: "Long-horizon Forecasting", why: "14 atmospheric features. Informer paper uses it. Long-term dependencies between temperature, pressure, humidity.", freq: "10min", size: "420,551 rows × 14 cols", eda: "Seasonal heatmap, lag correlation, multivariate decomposition", metrics: "MSE, CRPS" },
      ]
    },
  ];

  const [selected, setSelected] = useState(0);

  return (
    <div>
      <H2>📦 Section 3: Dataset Recommendations</H2>
      <P>Matching the right dataset to the right method is critical. Each method has structural requirements (stationarity, frequency, length) that must align with dataset properties.</P>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: "1.2rem" }}>
        {datasets.map((d, i) => (
          <button key={i} onClick={() => setSelected(i)}
            style={{ background: selected === i ? d.color : "#16213e", color: selected === i ? "#000" : d.color, border: `1px solid ${d.color}`, borderRadius: 20, padding: "6px 16px", cursor: "pointer", fontWeight: 600, fontSize: 13, transition: "all 0.2s" }}>
            {d.method}
          </button>
        ))}
      </div>

      {datasets[selected].recs.map(r => (
        <Card key={r.name} accent={datasets[selected].color}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
            <div>
              <div style={{ fontWeight: 700, color: "#e8e8f0", fontSize: 16 }}>{r.name}</div>
              <div style={{ color: "#888", fontSize: 12, marginTop: 2 }}>🔗 {r.link}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <TAG c="blue">{r.domain}</TAG>
              <TAG c="purple">{r.type}</TAG>
            </div>
          </div>
          <Grid cols={3}>
            <Pill label="Frequency" value={r.freq} c="blue" />
            <Pill label="Size" value={r.size} c="green" />
            <Pill label="Metrics" value={r.metrics} c="amber" />
          </Grid>
          <div style={{ marginTop: 10 }}>
            <div style={{ color: "#6fcf97", fontSize: 13, fontWeight: 600 }}>Why this dataset? ✓</div>
            <P>{r.why}</P>
            <div style={{ color: "#7ec8e3", fontSize: 13, fontWeight: 600, marginTop: 6 }}>EDA to run</div>
            <P>{r.eda}</P>
          </div>
        </Card>
      ))}
    </div>
  );
}

function S4() {
  const [param, setParam] = useState({ p: 2, d: 1, q: 2 });

  return (
    <div>
      <H2>📈 Section 4: ARIMA — Auto-Regressive Integrated Moving Average</H2>

      <Tip>Intuition: ARIMA assumes the future is a linear combination of the recent past (AR part) plus a correction for recent forecast errors (MA part), after making the series stationary (I part).</Tip>

      <H3>The Three Components</H3>
      <Grid cols={3}>
        {[
          { letter: "AR(p)", name: "AutoRegressive", color: "#7ec8e3", desc: "Xₜ depends on its own p previous values. Like using yesterday's sales to predict today's.", math: "Xₜ = Σᵢ₌₁ᵖ φᵢXₜ₋ᵢ + εₜ" },
          { letter: "I(d)", name: "Integrated", color: "#6fcf97", desc: "Difference the series d times to achieve stationarity. First difference removes linear trend.", math: "X'ₜ = Xₜ - Xₜ₋₁ (d=1)\nX''ₜ = X'ₜ - X'ₜ₋₁ (d=2)" },
          { letter: "MA(q)", name: "Moving Average", color: "#bb86fc", desc: "Xₜ depends on q past forecast errors. Corrects for shocks and surprises.", math: "Xₜ = εₜ + Σⱼ₌₁ᵍ θⱼεₜ₋ⱼ" },
        ].map(c => (
          <div key={c.letter} style={{ background: "#16213e", border: `1px solid ${c.color}30`, borderRadius: 10, padding: "1rem" }}>
            <div style={{ fontSize: 28, fontWeight: 900, color: c.color, fontFamily: "monospace" }}>{c.letter}</div>
            <div style={{ fontWeight: 600, color: "#e8e8f0", marginBottom: 6 }}>{c.name}</div>
            <P>{c.desc}</P>
            <div style={{ background: "#0d0d1a", borderRadius: 6, padding: "0.5rem", fontFamily: "monospace", fontSize: 12, color: c.color, whiteSpace: "pre-line", marginTop: 8 }}>{c.math}</div>
          </div>
        ))}
      </Grid>

      <H3>Interactive: ARIMA(p,d,q) Parameter Guide</H3>
      <Card>
        <div style={{ display: "flex", gap: 24, marginBottom: 16, flexWrap: "wrap" }}>
          {["p", "d", "q"].map(key => (
            <div key={key} style={{ flex: 1, minWidth: 120 }}>
              <label style={{ color: "#888", fontSize: 13 }}>{key === "p" ? "p — AR order" : key === "d" ? "d — Differencing" : "q — MA order"}</label>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
                <input type="range" min={0} max={5} value={param[key]}
                  onChange={e => setParam(prev => ({ ...prev, [key]: Number(e.target.value) }))}
                  style={{ flex: 1 }} />
                <span style={{ color: "#7ec8e3", fontWeight: 700, minWidth: 20, fontFamily: "monospace" }}>{param[key]}</span>
              </div>
            </div>
          ))}
        </div>
        <div style={{ background: "#0d1a2e", borderRadius: 8, padding: "0.8rem", fontFamily: "monospace", fontSize: 14 }}>
          <div style={{ color: "#7ec8e3" }}>ARIMA({param.p}, {param.d}, {param.q})</div>
          <div style={{ color: "#888", fontSize: 12, marginTop: 4 }}>
            {param.p === 0 && param.q === 0 ? "→ Pure I(d) — just differencing, no autoregression" : ""}
            {param.d === 0 && param.p > 0 && param.q > 0 ? "→ ARMA (series already stationary)" : ""}
            {param.p > 0 && param.q === 0 && param.d > 0 ? "→ ARI model" : ""}
            {param.q > 0 && param.p === 0 && param.d > 0 ? "→ IMA model" : ""}
            {param.p > 0 && param.q > 0 && param.d > 0 ? "→ Full ARIMA: Apply PACF to find p, ACF to find q" : ""}
          </div>
          <div style={{ color: "#6fcf97", fontSize: 12, marginTop: 8 }}>
            Read ACF/PACF → PACF cuts off at lag {param.p} (AR={param.p}), ACF cuts off at lag {param.q} (MA={param.q}), difference {param.d} time(s)
          </div>
        </div>
      </Card>

      <H3>ARIMA Full Workflow</H3>
      {[
        { n: 1, title: "Check Stationarity", detail: "Plot rolling mean/std. Run ADF (p<0.05 = stationary) and KPSS. If non-stationary → difference." },
        { n: 2, title: "Determine d", detail: "Apply first difference. Test again. Repeat until stationary. Usually d=0,1, or 2." },
        { n: 3, title: "Plot ACF and PACF", detail: "ACF: MA order q = lag where it cuts off. PACF: AR order p = lag where it cuts off. Exponential decay = included component." },
        { n: 4, title: "Grid Search / Auto-ARIMA", detail: "Use pmdarima.auto_arima() or grid search over (p,d,q) range. Select by AIC/BIC (lower = better)." },
        { n: 5, title: "Fit and Check Residuals", detail: "Residuals should look like white noise: zero mean, constant variance, no autocorrelation (Ljung-Box test)." },
        { n: 6, title: "Forecast and Evaluate", detail: "Use walk-forward validation. Report MAE, RMSE, MAPE. Compare to naive baseline (last value)." },
      ].map(s => (
        <div key={s.n} style={{ display: "flex", gap: 12, marginBottom: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#1e3a7a", color: "#7ec8e3", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, flexShrink: 0 }}>{s.n}</div>
          <div style={{ flex: 1, background: "#16213e", borderRadius: 8, padding: "0.7rem" }}>
            <div style={{ fontWeight: 600, color: "#e8e8f0" }}>{s.title}</div>
            <div style={{ color: "#90b8d8", fontSize: 13, marginTop: 2 }}>{s.detail}</div>
          </div>
        </div>
      ))}

      <CodeBlock code={`import pmdarima as pm
from statsmodels.tsa.arima.model import ARIMA
import matplotlib.pyplot as plt

# ── Auto-ARIMA (recommended starting point) ────────────
model = pm.auto_arima(train, seasonal=True, m=12,
                      stepwise=True, suppress_warnings=True,
                      information_criterion='aic', trace=True)
print(model.summary())

# ── Manual ARIMA ───────────────────────────────────────
model = ARIMA(train, order=(p, d, q),
              seasonal_order=(P, D, Q, m))  # SARIMA
results = model.fit()

# ── Residual Analysis ──────────────────────────────────
residuals = results.resid
results.plot_diagnostics(figsize=(12,8))
# Check: Q-Q plot (normality), ACF of residuals (no pattern)

# ── Forecast ───────────────────────────────────────────
forecast = results.forecast(steps=horizon)
conf_int = results.get_forecast(steps=horizon).conf_int()`} />

      <H3>SARIMA — For Seasonal Data</H3>
      <Card>
        <P>SARIMA(p,d,q)(P,D,Q,m) adds seasonal AR, differencing, and MA terms. m = seasonal period.</P>
        <div style={{ fontFamily: "monospace", background: "#0d0d1a", padding: "0.8rem", borderRadius: 8, color: "#bb86fc", fontSize: 13 }}>
          SARIMA(1,1,1)(1,1,1,12)  ← monthly data (m=12)<br />
          SARIMA(2,1,0)(0,1,1,7)   ← daily data with weekly seasonality (m=7)
        </div>
      </Card>

      <H3>Common Mistakes & Limitations</H3>
      <Warn>Fitting ARIMA on non-stationary data → parameters will be wrong. Always test and difference first.</Warn>
      <Warn>ARIMA assumes linear relationships. It CANNOT capture non-linear patterns, long-range dependencies &gt; max(p,q) lags, or multiple seasonal periods (e.g., hourly data with daily AND weekly seasonality).</Warn>
      <Warn>MAPE is undefined when actual values = 0. Use sMAPE or MAE for count data.</Warn>
    </div>
  );
}

function S5() {
  return (
    <div>
      <H2>🧠 Section 5: CNN for Time Series</H2>
      <Tip>Intuition: Just as 2D CNNs find visual patterns (edges, textures) in images, 1D CNNs find temporal patterns (spikes, slopes, oscillations) in time series. Each kernel is a pattern detector that slides through time.</Tip>

      <H3>How Convolution Works in Time Series</H3>
      <P>A kernel (filter) of width k slides across the time series. At each position, it computes dot product — a high activation means the kernel pattern matched that local window. Multiple kernels learn multiple pattern types simultaneously.</P>
      <Card>
        <div style={{ fontFamily: "monospace", background: "#0d0d1a", padding: "0.8rem", borderRadius: 8, color: "#7ec8e3", fontSize: 13 }}>
          Input: x[1..N] (time series)<br />
          Kernel: w[1..k] (learned weights)<br />
          Output: c[t] = Σᵢ x[t+i] · w[i]  (feature map)<br /><br />
          High c[t] → kernel pattern detected at time t<br />
          Peak locations in feature map → event times
        </div>
      </Card>

      <H3>What Each Component Learns</H3>
      <Grid cols={2}>
        {[
          { name: "Kernel / Filter", c: "#7ec8e3", desc: "A learnable pattern detector. A kernel resembling a spike detects peaks. A ramp-shaped kernel detects trends. The network learns whatever patterns discriminate classes." },
          { name: "Feature Map", c: "#6fcf97", desc: "Output of one kernel sliding over the input. High values where pattern matches. Length ≈ N - k + 1 (valid padding) or N (same padding)." },
          { name: "Max Pooling", c: "#bb86fc", desc: "Takes the strongest activation in each window. Provides translation invariance — a pattern triggers regardless of exact position. Reduces dimensionality." },
          { name: "Dilation", c: "#f2c94c", desc: "Inserts gaps between kernel positions. Dilated Conv1D with rate=2 has kernel [x, _, x, _, x] — captures patterns at double the range without extra params. WaveNet uses stacked dilations." },
        ].map(i => (
          <div key={i.name} style={{ background: "#16213e", border: `1px solid ${i.c}30`, borderRadius: 8, padding: "0.9rem" }}>
            <div style={{ fontWeight: 600, color: i.c, marginBottom: 4 }}>{i.name}</div>
            <P>{i.desc}</P>
          </div>
        ))}
      </Grid>

      <H3>Receptive Field and Dilated CNNs</H3>
      <Card>
        <P>Receptive field = total input range one output neuron "sees". Stack dilated layers to expand it exponentially:</P>
        <CodeBlock lang="text" code={`Layer 1: dilation=1, kernel=3  → receptive field = 3
Layer 2: dilation=2, kernel=3  → receptive field = 7
Layer 3: dilation=4, kernel=3  → receptive field = 15
Layer 4: dilation=8, kernel=3  → receptive field = 31
Total 4 layers → 31-step receptive field with just 4×3=12 parameters per channel`} />
      </Card>

      <H3>Architecture Templates</H3>
      <CodeBlock code={`import torch
import torch.nn as nn

# ── 1D CNN for Classification ─────────────────────────
class CNN1D_Classifier(nn.Module):
    def __init__(self, in_channels, num_classes):
        super().__init__()
        self.net = nn.Sequential(
            nn.Conv1d(in_channels, 64, kernel_size=7, padding=3),
            nn.BatchNorm1d(64), nn.ReLU(),
            nn.MaxPool1d(2),
            nn.Conv1d(64, 128, kernel_size=5, padding=2),
            nn.BatchNorm1d(128), nn.ReLU(),
            nn.MaxPool1d(2),
            nn.Conv1d(128, 256, kernel_size=3, padding=1),
            nn.BatchNorm1d(256), nn.ReLU(),
            nn.AdaptiveAvgPool1d(1),
        )
        self.classifier = nn.Linear(256, num_classes)
    def forward(self, x):  # x: (B, C, T)
        return self.classifier(self.net(x).squeeze(-1))

# ── Dilated Temporal Convolutional Network (TCN) ──────
class TemporalBlock(nn.Module):
    def __init__(self, n_in, n_out, k, d):
        super().__init__()
        self.conv = nn.Conv1d(n_in, n_out, k,
                              padding=(k-1)*d, dilation=d)
        self.norm = nn.BatchNorm1d(n_out)
        self.relu = nn.ReLU()
        self.downsample = nn.Conv1d(n_in, n_out, 1) if n_in != n_out else None
    def forward(self, x):
        out = self.relu(self.norm(self.conv(x)[..., :x.size(-1)]))
        res = x if self.downsample is None else self.downsample(x)
        return out + res`} />

      <H3>Why CNN works well for these domains</H3>
      <Grid cols={2}>
        {[
          { domain: "ECG / Heart", reason: "QRS complex, P-wave, T-wave are local waveform patterns. Kernels learn these shapes. Temporal shift-invariance is essential.", tags: ["waveform", "periodic", "local patterns"] },
          { domain: "Human Activity", reason: "Walking = repeated short stride patterns. Kernels detect stride rhythm. Different activities have different local motion signatures.", tags: ["accelerometer", "gyroscope", "classification"] },
          { domain: "Audio / Speech", reason: "Phonemes are short time-localized sounds. MFCC + Conv1D or raw waveform + dilated CNN (WaveNet). Frequency changes captured by kernels.", tags: ["high-frequency", "spectrogram", "MFCC"] },
          { domain: "Industrial Sensor", reason: "Bearing faults create characteristic vibration patterns. CNN detects these regardless of phase shift. Good for predictive maintenance.", tags: ["vibration", "fault detection", "FFT+CNN"] },
        ].map(d => (
          <div key={d.domain} style={{ background: "#16213e", border: "1px solid #2a3a5a", borderRadius: 8, padding: "0.8rem" }}>
            <div style={{ fontWeight: 700, color: "#7ec8e3", marginBottom: 4 }}>{d.domain}</div>
            <P>{d.reason}</P>
            <div>{d.tags.map(t => <TAG key={t} c="green">{t}</TAG>)}</div>
          </div>
        ))}
      </Grid>
    </div>
  );
}

function S6() {
  return (
    <div>
      <H2>〰️ Section 6: Frequency Domain Methods</H2>
      <Tip>Intuition: Any periodic signal can be expressed as a sum of sine waves at different frequencies. Fourier Transform reveals which frequencies are present and how strongly — like decomposing white light into a rainbow.</Tip>

      <H3>From Time Domain to Frequency Domain</H3>
      <P>Time domain asks: "What is the value at time t?" Frequency domain asks: "Which oscillations compose this signal?" Both representations contain the same information — they are just different views.</P>
      <Card>
        <div style={{ fontFamily: "monospace", background: "#0d0d1a", padding: "0.8rem", borderRadius: 8, color: "#7ec8e3", fontSize: 13 }}>
          Fourier Transform:<br />
          F[x](ω) = ∫ x(t) · e^(−iωt) dt<br /><br />
          |F[x](ω)|² = Power Spectral Density at frequency ω<br />
          Peak in PSD → dominant oscillation period T = 2π/ω<br /><br />
          e.g., peak at ω=2π/7 → weekly seasonality (T=7 days)
        </div>
      </Card>

      <H3>Fast Fourier Transform (FFT) — O(N log N)</H3>
      <P>Cooley-Tukey algorithm (1965): divide-and-conquer. Splits N-point DFT into two N/2-point DFTs recursively. Reduces O(N²) naive DFT to O(N log N).</P>
      <CodeBlock code={`import numpy as np
from scipy import signal
import matplotlib.pyplot as plt

def analyze_frequency(ts, fs=1.0):
    """
    ts: time series array
    fs: sampling frequency (samples per unit time)
    """
    N = len(ts)
    
    # ── Raw FFT ───────────────────────────────────────
    fft_vals = np.fft.rfft(ts - ts.mean())  # remove DC
    freqs = np.fft.rfftfreq(N, d=1/fs)
    power = np.abs(fft_vals) ** 2  # Power Spectral Density
    
    # ── Find dominant periods ──────────────────────────
    peak_idx = np.argsort(power)[-10:]  # top 10 peaks
    dominant_periods = 1 / freqs[peak_idx[freqs[peak_idx] > 0]]
    print("Dominant periods:", dominant_periods)
    
    # ── Welch PSD (smoother estimate) ─────────────────
    freqs_w, psd = signal.welch(ts, fs, nperseg=256)
    
    # ── Spectrogram ────────────────────────────────────
    f, t, Sxx = signal.spectrogram(ts, fs, nperseg=128, noverlap=64)
    # Sxx[i,j] = power at frequency f[i], time t[j]
    
    return freqs, power, freqs_w, psd, f, t, Sxx

# ── Fourier Features for ML ────────────────────────────
def fourier_features_from_fft(ts, n_components=10):
    """Extract amplitude + phase of top n_components frequencies as features"""
    fft_vals = np.fft.rfft(ts)
    amplitudes = np.abs(fft_vals)[:n_components]
    phases = np.angle(fft_vals)[:n_components]
    return np.concatenate([amplitudes, phases])`} />

      <H3>Key Concepts</H3>
      <Grid cols={2}>
        {[
          { name: "Nyquist Theorem", c: "#7ec8e3", desc: "To detect frequency f, must sample at ≥ 2f. Sampling at 100Hz → max detectable frequency = 50Hz. Violating this causes aliasing." },
          { name: "Aliasing", c: "#eb5757", desc: "Under-sampling makes high frequencies appear as low ones. Always check sampling rate vs. signal frequency." },
          { name: "Spectral Leakage", c: "#f2c94c", desc: "Signal length not multiple of period → frequency smearing. Apply windowing (Hann, Hamming) to reduce leakage." },
          { name: "Periodogram", c: "#6fcf97", desc: "Squared magnitude of FFT. Estimates power at each frequency. Noisy — smooth with Welch method (average over overlapping windows)." },
        ].map(i => (
          <div key={i.name} style={{ background: "#16213e", border: `1px solid ${i.c}30`, borderRadius: 8, padding: "0.9rem" }}>
            <div style={{ fontWeight: 600, color: i.c, marginBottom: 4 }}>{i.name}</div>
            <P>{i.desc}</P>
          </div>
        ))}
      </Grid>

      <H3>Spectrogram: FFT Over Time</H3>
      <P>A spectrogram applies FFT to sliding windows. The result is a 2D matrix: rows = frequencies, columns = time. This can be treated as an image and fed to Conv2D — used extensively in speech recognition.</P>
      <Tip>Speech Recognition Pipeline: Raw Audio → Mel-Spectrogram → Conv2D → Classification. The spectrogram captures how speech phonemes change in the frequency-time plane.</Tip>

      <H3>When to Use Frequency Methods</H3>
      <Grid cols={2}>
        {[
          { use: "✓ Good for", items: ["Detecting hidden periodicities", "Machinery fault detection (bearing resonance)", "Audio/speech feature extraction", "Climate seasonality analysis", "Stationary signals"] },
          { use: "✗ Limitations", items: ["Non-stationary signals (frequency changes over time)", "Short time series (poor frequency resolution)", "Aliasing if sampling rate too low", "FFT assumes global periodicity"] },
        ].map(s => (
          <div key={s.use} style={{ background: "#16213e", border: "1px solid #2a3a5a", borderRadius: 8, padding: "0.9rem" }}>
            <div style={{ fontWeight: 600, color: s.use.startsWith("✓") ? "#6fcf97" : "#eb5757", marginBottom: 8 }}>{s.use}</div>
            {s.items.map(item => <div key={item} style={{ color: "#90b8d8", fontSize: 13, marginBottom: 4 }}>{item}</div>)}
          </div>
        ))}
      </Grid>
    </div>
  );
}

function S7() {
  return (
    <div>
      <H2>🌊 Section 7: Wavelet Analysis</H2>
      <Tip>Intuition: FFT tells you which frequencies exist globally — but not when they occur. Wavelets give both time and frequency information simultaneously. Like a musical score vs. a simple frequency count of all notes played.</Tip>

      <H3>FFT vs Wavelet: The Core Difference</H3>
      <Grid cols={2}>
        {[
          { name: "Fourier Transform (FFT)", c: "#f2c94c", points: ["Global frequency analysis", "Perfect frequency resolution", "Zero time resolution", "Assumes stationarity", "Basis: infinite sine waves"] },
          { name: "Wavelet Transform", c: "#bb86fc", points: ["Local time-frequency analysis", "Adaptive resolution (Heisenberg)", "Both time AND frequency info", "Works on non-stationary signals", "Basis: localized wavelets (finite)"] },
        ].map(m => (
          <div key={m.name} style={{ background: "#16213e", border: `1px solid ${m.c}30`, borderRadius: 8, padding: "0.9rem" }}>
            <div style={{ fontWeight: 600, color: m.c, marginBottom: 8 }}>{m.name}</div>
            {m.points.map(p => <div key={p} style={{ color: "#90b8d8", fontSize: 13, marginBottom: 3 }}>→ {p}</div>)}
          </div>
        ))}
      </Grid>

      <H3>Wavelet Transform Formula</H3>
      <Card>
        <div style={{ fontFamily: "monospace", background: "#0d0d1a", padding: "0.8rem", borderRadius: 8, color: "#bb86fc", fontSize: 13 }}>
          W[x](a, b) = ∫ x(t) · Ψ*(a,b,t) dt<br /><br />
          Ψ(a,b,t) = (1/√a) · ψ((t-b)/a)<br /><br />
          a = scale (controls frequency: small a = high freq)<br />
          b = translation (time position of wavelet)<br /><br />
          Morlet wavelet: Ψ(t) = cos(ω₀t) · exp(-t²/2)<br />
          Haar wavelet:   Ψ(t) = +1 for t∈[0,0.5), -1 for t∈[0.5,1)
        </div>
      </Card>

      <H3>Types of Wavelets and Use Cases</H3>
      <Grid cols={2}>
        {[
          { name: "Morlet Wavelet", c: "#bb86fc", desc: "Sine wave modulated by Gaussian. Best for oscillatory signals: EEG, ECG, financial time series. Excellent time-frequency balance.", use: "EEG brain waves, vibration analysis" },
          { name: "Haar Wavelet", c: "#7ec8e3", desc: "Simplest wavelet — piecewise constant. Detects abrupt changes, edges, discontinuities. Basis of JPEG2000 image compression.", use: "Edge detection, image compression, seismic P-waves" },
          { name: "Daubechies Wavelet", c: "#6fcf97", desc: "Smooth compact support wavelet. Good for smooth signals with local variations. db4 commonly used in biomedical signal processing.", use: "ECG denoising, financial volatility" },
          { name: "Mexican Hat (LoG)", c: "#f2c94c", desc: "Second derivative of Gaussian. Detects peaks and valleys. Used in blob detection and ridge detection in scalograms.", use: "Peak detection, ridge analysis in scalograms" },
        ].map(w => (
          <div key={w.name} style={{ background: "#16213e", border: `1px solid ${w.c}30`, borderRadius: 8, padding: "0.9rem" }}>
            <div style={{ fontWeight: 600, color: w.c, marginBottom: 4 }}>{w.name}</div>
            <P>{w.desc}</P>
            <div style={{ color: "#888", fontSize: 12 }}>Best for: {w.use}</div>
          </div>
        ))}
      </Grid>

      <H3>Scalogram — The Wavelet Spectrogram</H3>
      <P>A scalogram is a 2D plot of |W[x](a,b)|² (color = power at scale a, position b). Unlike spectrogram: uses variable window size — wide at low frequencies (good time resolution for fast events), narrow at high frequencies.</P>

      <Tip>Reading a scalogram: Horizontal ridge = time-consistent frequency. Vertical ridge = broadband burst (transient). Separate ridges = mixture of oscillatory components. This makes scalograms perfect for EEG where multiple brain rhythms coexist.</Tip>

      <H3>Wavelet Denoising Pipeline</H3>
      <CodeBlock code={`import pywt
import numpy as np

def wavelet_denoise(signal, wavelet='db4', level=4, threshold='soft'):
    """
    Denoise a signal using wavelet thresholding.
    Works excellently for ECG, EEG, sensor data.
    """
    # Decompose
    coeffs = pywt.wavedec(signal, wavelet, level=level)
    
    # Estimate noise from finest level
    sigma = np.median(np.abs(coeffs[-1])) / 0.6745
    
    # Universal threshold (Donoho & Johnstone)
    uthresh = sigma * np.sqrt(2 * np.log(len(signal)))
    
    # Threshold detail coefficients (keep approximation)
    coeffs_thresh = [coeffs[0]]  # keep approximation
    for detail in coeffs[1:]:
        if threshold == 'soft':
            coeffs_thresh.append(pywt.threshold(detail, uthresh, 'soft'))
        else:
            coeffs_thresh.append(pywt.threshold(detail, uthresh, 'hard'))
    
    return pywt.waverec(coeffs_thresh, wavelet)

# ── Wavelet Feature Extraction ─────────────────────────
def wavelet_features(signal, wavelet='db4', level=5):
    """Extract statistical features from wavelet sub-bands."""
    coeffs = pywt.wavedec(signal, wavelet, level=level)
    features = []
    for c in coeffs:
        features.extend([
            np.mean(np.abs(c)),           # Mean absolute value
            np.std(c),                    # Standard deviation
            np.sum(c**2),                 # Energy
            np.max(np.abs(c)),            # Max absolute value
        ])
    return np.array(features)

# ── Continuous Wavelet Transform (Scalogram) ───────────
import matplotlib.pyplot as plt

scales = np.arange(1, 128)
coefficients, frequencies = pywt.cwt(signal, scales, 'morl', sampling_period=1/fs)
scalogram = np.abs(coefficients) ** 2  # Power`} />

      <H3>Hybrid: Wavelet + CNN Pipeline</H3>
      <P>The state-of-the-art approach for biomedical signals: convert raw signal to scalogram (CWT) → treat as 2D image → feed to Conv2D network. Both temporal and frequency patterns are captured in the image.</P>
      <Tip>Reference: Lee & Kwak (2023) Heart Sound Classification — WST + CWT features fed to 1D-CNN and 2D-CNN ensemble. Achieves state-of-the-art on PhysioNet heart sound dataset.</Tip>
    </div>
  );
}

function S8() {
  return (
    <div>
      <H2>⚡ Section 8: Transformer for Time Series</H2>
      <Tip>Intuition: RNNs process sequences step-by-step (like reading left to right). Transformers look at ALL positions simultaneously via attention — enabling direct long-range connections without the vanishing gradient problem.</Tip>

      <H3>Self-Attention Mechanism</H3>
      <P>Self-attention asks: "For predicting the next value, which past time steps are most relevant?" It computes pairwise similarity between all positions — enabling direct modeling of dependencies at any distance.</P>
      <Card>
        <div style={{ fontFamily: "monospace", background: "#0d0d1a", padding: "0.8rem", borderRadius: 8, color: "#f2994a", fontSize: 13 }}>
          Q = XWq  (Query: what am I looking for?)<br />
          K = XWk  (Key: what do I offer?)<br />
          V = XWv  (Value: what I actually contribute)<br /><br />
          Attention(Q,K,V) = Softmax(QKᵀ/√d) V<br /><br />
          The division by √d prevents vanishing gradients from large dot products.<br />
          Result: weighted average of all values, weighted by query-key similarity.
        </div>
      </Card>

      <H3>Positional Encoding</H3>
      <P>Transformers have no inherent sense of order — attention is permutation-equivariant. Positional encoding injects position information. Standard sinusoidal encoding:</P>
      <Card>
        <div style={{ fontFamily: "monospace", background: "#0d0d1a", padding: "0.8rem", borderRadius: 8, color: "#56ccf2", fontSize: 13 }}>
          PE(pos, 2i)   = sin(pos / 10000^(2i/d_model))<br />
          PE(pos, 2i+1) = cos(pos / 10000^(2i/d_model))<br /><br />
          Each dimension has a different frequency → unique encoding per position.<br />
          Time series: also add temporal stamps (hour, day, month, year) as extra features.
        </div>
      </Card>

      <H3>Transformer Variants for Time Series</H3>
      {[
        {
          name: "Informer (Zhou et al., AAAI 2021)", c: "#f2994a",
          problem: "Standard transformer: O(L²) memory — infeasible for long sequences (L=1000+).",
          solution: "ProbSparse self-attention: only Top-u queries attend. O(L log L) complexity. Distilling encoder halves sequence length at each layer.",
          best: "Long-sequence forecasting (720 steps). ETT, ECL datasets."
        },
        {
          name: "Autoformer (Wu et al., NeurIPS 2021)", c: "#bb86fc",
          problem: "Standard attention doesn't exploit temporal periodicity in time series.",
          solution: "Auto-Correlation replaces attention: computes correlation in frequency domain via FFT. O(L log L). Adds series decomposition blocks (trend + seasonal separation) into each layer.",
          best: "Strongly seasonal datasets. Weather, Exchange Rate, ETT."
        },
        {
          name: "PatchTST (Nie et al., ICLR 2023)", c: "#6fcf97",
          problem: "Point-wise tokens waste context window. Time series has local semantic structure.",
          solution: "Divide time series into patches (16-64 steps). Each patch is one token. Drastically reduces sequence length, enables longer lookback. Channel independence improves generalization.",
          best: "Long-term forecasting with multivariate series. State-of-the-art on ETT benchmarks."
        },
        {
          name: "iTransformer (Liu et al., ICLR 2024)", c: "#7ec8e3",
          problem: "Applying attention along time dimension doesn't always capture cross-variate dependencies.",
          solution: "Inverted Transformer: treat each variate as a token. Attention operates across variates, not time. FFN processes temporal patterns per-variate.",
          best: "Highly correlated multivariate forecasting (traffic, electricity)."
        },
      ].map(m => (
        <div key={m.name} style={{ background: "#16213e", border: `1px solid ${m.c}30`, borderRadius: 10, padding: "1rem", marginBottom: 12 }}>
          <div style={{ fontWeight: 700, color: m.c, marginBottom: 8 }}>{m.name}</div>
          <div style={{ color: "#eb5757", fontSize: 13, marginBottom: 4 }}>Problem: {m.problem}</div>
          <div style={{ color: "#90b8d8", fontSize: 13, marginBottom: 4 }}>Solution: {m.solution}</div>
          <div style={{ color: "#6fcf97", fontSize: 13 }}>Best for: {m.best}</div>
        </div>
      ))}

      <H3>RNN/LSTM vs Transformer</H3>
      <Grid cols={2}>
        {[
          { name: "LSTM", c: "#6fcf97", pros: ["Works on small datasets", "Natural sequence modeling", "Lower memory for short seqs", "Good for online/streaming"], cons: ["Vanishing gradient for long deps", "Sequential — not parallelizable", "Hard to capture very long patterns"] },
          { name: "Transformer", c: "#f2994a", pros: ["Direct long-range dependencies", "Fully parallelizable (fast GPU)", "Global context in one layer", "Scales with data"], cons: ["Quadratic memory (vanilla)", "Needs large datasets", "Positional encoding is hand-crafted", "May underfit short sequences"] },
        ].map(m => (
          <div key={m.name} style={{ background: "#16213e", border: `1px solid ${m.c}30`, borderRadius: 8, padding: "0.9rem" }}>
            <div style={{ fontWeight: 700, color: m.c, marginBottom: 8 }}>{m.name}</div>
            <div style={{ color: "#6fcf97", fontSize: 12, marginBottom: 4 }}>✓ Pros</div>
            {m.pros.map(p => <div key={p} style={{ color: "#90b8d8", fontSize: 12, marginBottom: 2 }}>• {p}</div>)}
            <div style={{ color: "#eb5757", fontSize: 12, marginTop: 8, marginBottom: 4 }}>✗ Cons</div>
            {m.cons.map(p => <div key={p} style={{ color: "#90b8d8", fontSize: 12, marginBottom: 2 }}>• {p}</div>)}
          </div>
        ))}
      </Grid>

      <CodeBlock code={`# ── PatchTST-style implementation ─────────────────────
import torch, torch.nn as nn

class PatchTST(nn.Module):
    def __init__(self, seq_len=336, patch_len=16, stride=8,
                 d_model=128, n_heads=8, n_layers=3,
                 pred_len=96, n_vars=7):
        super().__init__()
        n_patches = (seq_len - patch_len) // stride + 1
        self.patch_embed = nn.Linear(patch_len, d_model)
        self.pos_embed = nn.Parameter(torch.randn(1, n_vars, n_patches, d_model) * 0.02)
        encoder_layer = nn.TransformerEncoderLayer(d_model, n_heads, dim_feedforward=512, batch_first=True)
        self.encoder = nn.TransformerEncoder(encoder_layer, n_layers)
        self.head = nn.Linear(n_patches * d_model, pred_len)
        self.patch_len = patch_len; self.stride = stride; self.n_vars = n_vars

    def forward(self, x):  # x: (B, T, N)
        B, T, N = x.shape
        # Patch extraction
        patches = x.unfold(1, self.patch_len, self.stride)  # (B, n_patches, N, patch_len)
        patches = patches.permute(0, 2, 1, 3)               # (B, N, n_patches, patch_len)
        patches = self.patch_embed(patches) + self.pos_embed # (B, N, n_patches, d_model)
        # Encode each variate independently
        patches = patches.reshape(B * N, patches.size(2), -1)
        out = self.encoder(patches)                           # (B*N, n_patches, d_model)
        out = out.reshape(B, N, -1)
        return self.head(out).transpose(1, 2)                 # (B, pred_len, N)`} />
    </div>
  );
}

function S9() {
  const rows = [
    { method: "ARIMA / SARIMA", bestFor: "Univariate, linear, seasonal", weakness: "Linear only, no multivariate, short memory", speed: "⚡⚡⚡⚡", interp: "★★★★★", nonstat: "✓ (with differencing)", bigData: "✗ No", scale: "Low" },
    { method: "CNN (1D)", bestFor: "Local pattern detection, classification", weakness: "Limited receptive field, misses global patterns", speed: "⚡⚡⚡", interp: "★★★", nonstat: "✓ (w/ normalization)", bigData: "△ Medium", scale: "Medium" },
    { method: "FFT / Spectral", bestFor: "Periodicity detection, stationary signals", weakness: "Non-stationary signals, no time localization", speed: "⚡⚡⚡⚡", interp: "★★★★", nonstat: "✗ Assumes stationary", bigData: "✗ No", scale: "Any" },
    { method: "Wavelet Analysis", bestFor: "Non-stationary, biomedical, multi-resolution", weakness: "Complex interpretation, wavelet selection hard", speed: "⚡⚡⚡", interp: "★★★", nonstat: "✓✓ Excellent", bigData: "△ Medium", scale: "Medium" },
    { method: "LSTM / GRU", bestFor: "Sequential dependencies, variable-length", weakness: "Vanishing gradient, slow training, non-parallel", speed: "⚡⚡", interp: "★★", nonstat: "✓", bigData: "△ Medium+", scale: "Medium" },
    { method: "Transformer", bestFor: "Long-range deps, multivariate, large-scale", weakness: "Needs large data, quadratic complexity (vanilla)", speed: "⚡⚡⚡ (GPU)", interp: "★★", nonstat: "✓ (with PE)", bigData: "✓✓ Yes", scale: "Large" },
  ];

  return (
    <div>
      <H2>📋 Section 9: Method Comparison Table</H2>
      <P>Choosing the right model depends on: data size, sequence length, stationarity, interpretability needs, and computational budget.</P>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ background: "#16213e" }}>
              {["Method", "Best For", "Key Weakness", "Speed", "Interpretability", "Non-stationary?", "Needs Big Data?"].map(h => (
                <th key={h} style={{ padding: "10px 12px", textAlign: "left", color: "#7ec8e3", fontWeight: 600, borderBottom: "2px solid #2a3a6a", whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.method} style={{ background: i % 2 === 0 ? "#0d1220" : "#111827" }}>
                <td style={{ padding: "10px 12px", color: "#e8e8f0", fontWeight: 600, borderBottom: "1px solid #1e2e4a" }}>{r.method}</td>
                <td style={{ padding: "10px 12px", color: "#90b8d8", borderBottom: "1px solid #1e2e4a" }}>{r.bestFor}</td>
                <td style={{ padding: "10px 12px", color: "#f2994a", borderBottom: "1px solid #1e2e4a" }}>{r.weakness}</td>
                <td style={{ padding: "10px 12px", color: "#f2c94c", borderBottom: "1px solid #1e2e4a" }}>{r.speed}</td>
                <td style={{ padding: "10px 12px", color: "#6fcf97", borderBottom: "1px solid #1e2e4a" }}>{r.interp}</td>
                <td style={{ padding: "10px 12px", color: r.nonstat.startsWith("✓") ? "#6fcf97" : "#eb5757", borderBottom: "1px solid #1e2e4a" }}>{r.nonstat}</td>
                <td style={{ padding: "10px 12px", color: r.bigData.startsWith("✓") ? "#6fcf97" : r.bigData.startsWith("△") ? "#f2c94c" : "#eb5757", borderBottom: "1px solid #1e2e4a" }}>{r.bigData}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <H3>Decision Flowchart</H3>
      {[
        { q: "Is your data univariate with clear seasonality and < 1000 points?", a: "→ Start with ARIMA/SARIMA. Fast, interpretable, often competitive." },
        { q: "Do you need to classify or detect patterns in fixed-length windows?", a: "→ CNN (1D or TCN). HAR, ECG, waveform classification." },
        { q: "Does the signal have repeating frequencies? Is it roughly stationary?", a: "→ FFT/Spectral analysis + CNN on spectrogram." },
        { q: "Is the signal non-stationary with changing frequencies (EEG, ECG, seismic)?", a: "→ Wavelet analysis. Consider CWT scalogram + Conv2D." },
        { q: "Multivariate forecasting with > 500K samples and long horizon (96-720 steps)?", a: "→ Transformer (PatchTST, iTransformer). Requires GPU." },
        { q: "Online learning / streaming data / limited memory?", a: "→ LSTM/GRU or ARIMA. Transformers too heavy for online learning." },
      ].map(item => (
        <div key={item.q} style={{ background: "#16213e", borderRadius: 8, padding: "0.7rem 1rem", marginBottom: 8, borderLeft: "3px solid #2a5a9a" }}>
          <div style={{ color: "#e8e8f0", fontSize: 13, marginBottom: 4 }}>❓ {item.q}</div>
          <div style={{ color: "#7ec8e3", fontSize: 13, fontWeight: 500 }}>{item.a}</div>
        </div>
      ))}
    </div>
  );
}

function S10() {
  const levels = [
    {
      level: "LEVEL 1", title: "Beginner (0–3 months)", c: "#6fcf97",
      skills: ["Python basics (pandas, numpy, matplotlib)", "Time series concepts: trend, seasonality, stationarity", "ARIMA and SARIMA", "Time-based train/test split", "MAE, RMSE, MAPE metrics"],
      datasets: ["Air Passengers (monthly airline passengers)", "Superstore Sales (retail daily)", "Weather Temperature (NOAA daily)"],
      projects: ["Forecast monthly airline passengers with SARIMA", "Visualize seasonality decomposition", "Build ADF/KPSS stationarity dashboard"],
    },
    {
      level: "LEVEL 2", title: "Intermediate (3–6 months)", c: "#7ec8e3",
      skills: ["Feature engineering (lag, rolling, Fourier)", "1D CNN for classification", "FFT and spectral analysis", "Walk-forward cross-validation", "Hyperparameter tuning with Optuna"],
      datasets: ["UCI HAR (activity recognition)", "MIT-BIH ECG (arrhythmia classification)", "ETT (electricity transformer temperature)"],
      projects: ["Build CNN classifier for 6-activity HAR", "ECG arrhythmia detector", "Electricity demand forecasting with LSTM + CNN"],
    },
    {
      level: "LEVEL 3", title: "Advanced (6–12 months)", c: "#bb86fc",
      skills: ["Wavelet transform (CWT/DWT) + CNN pipeline", "Transformer models (Informer, Autoformer, PatchTST)", "Multivariate forecasting", "Ensemble methods", "N-BEATS, N-HiTS architectures"],
      datasets: ["PhysioNet EEG Motor Imagery", "M5 Forecasting Competition", "Jena Climate Dataset (14 variables)"],
      projects: ["EEG BCI classifier: scalogram → Conv2D", "Kaggle M5: hierarchical retail forecasting", "PatchTST on ETT long-horizon benchmark"],
    },
    {
      level: "LEVEL 4", title: "Research (12+ months)", c: "#f2994a",
      skills: ["Hybrid architectures (Wavelet+Transformer, CNN+Attention)", "Self-supervised learning for time series", "Foundation models (TimesFM, Chronos, MOIRAI)", "Anomaly detection (SPOT, TranAD)", "Contrastive learning (TS-TCC, SimTS)"],
      datasets: ["SMD (Server Machine Dataset — anomaly)", "TSER benchmark (91 datasets)", "Monash Time Series Forecasting Archive"],
      projects: ["Build hybrid Wavelet-Transformer model", "Self-supervised pre-training for ECG", "Reproduce and extend PatchTST on new domain"],
    },
  ];

  return (
    <div>
      <H2>🗺️ Section 10: Complete Project Roadmap</H2>
      <Tip>This roadmap takes you from zero to research-level. Don't skip levels — each builds on the previous. Track your progress by completing the projects at each level.</Tip>

      {levels.map(l => (
        <div key={l.level} style={{ background: "#16213e", border: `1px solid ${l.c}40`, borderRadius: 12, padding: "1.2rem", marginBottom: "1.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
            <div style={{ background: l.c, color: "#000", borderRadius: 6, padding: "4px 12px", fontWeight: 700, fontSize: 13 }}>{l.level}</div>
            <div style={{ color: l.c, fontWeight: 700, fontSize: 18 }}>{l.title}</div>
          </div>
          <Grid cols={3}>
            <div>
              <div style={{ color: "#888", fontSize: 12, fontWeight: 600, marginBottom: 8, textTransform: "uppercase" }}>Skills to Learn</div>
              {l.skills.map(s => <div key={s} style={{ color: "#90b8d8", fontSize: 13, marginBottom: 4 }}>▸ {s}</div>)}
            </div>
            <div>
              <div style={{ color: "#888", fontSize: 12, fontWeight: 600, marginBottom: 8, textTransform: "uppercase" }}>Recommended Datasets</div>
              {l.datasets.map(d => <div key={d} style={{ color: "#90b8d8", fontSize: 13, marginBottom: 4 }}>📦 {d}</div>)}
            </div>
            <div>
              <div style={{ color: "#888", fontSize: 12, fontWeight: 600, marginBottom: 8, textTransform: "uppercase" }}>Mini Projects</div>
              {l.projects.map(p => <div key={p} style={{ color: "#90b8d8", fontSize: 13, marginBottom: 4 }}>🎯 {p}</div>)}
            </div>
          </Grid>
        </div>
      ))}
    </div>
  );
}

function S11() {
  return (
    <div>
      <H2>🏆 Section 11: Kaggle & Research Strategy</H2>

      <H3>Choosing the Right Competition</H3>
      <Grid cols={2}>
        {[
          { icon: "🎓", title: "Beginner Competitions", desc: "Store Sales Forecasting, Bike Sharing Demand, Tabular Playground Series. Clear objectives, active forums, many public notebooks to learn from." },
          { icon: "⚔️", title: "Advanced Competitions", desc: "M5 Forecasting, Jane Street Market Prediction, Optiver Realized Volatility. Large prize pools, complex pipelines, domain expertise required." },
        ].map(c => (
          <div key={c.title} style={{ background: "#16213e", border: "1px solid #2a3a5a", borderRadius: 8, padding: "0.9rem" }}>
            <div style={{ fontSize: 24, marginBottom: 6 }}>{c.icon}</div>
            <div style={{ fontWeight: 600, color: "#e8e8f0", marginBottom: 4 }}>{c.title}</div>
            <P>{c.desc}</P>
          </div>
        ))}
      </Grid>

      <H3>Competition Workflow</H3>
      {[
        { step: "Week 1: EDA & Baseline", detail: "Read all forum posts. Replicate the leaderboard baseline. Understand the metric. Spot data quirks (missing values, leakage risks, outliers)." },
        { step: "Week 2–3: Feature Engineering", detail: "Lag features, rolling stats, Fourier features, date features, target encoding. Every additional feature must be validated with CV — not LB score." },
        { step: "Week 3–4: Model Development", detail: "Start with LightGBM (fast, powerful). Add neural models (LSTM, N-BEATS). Validate with TimeSeriesSplit. Tune with Optuna." },
        { step: "Week 4–5: Ensembling", detail: "Blend different model types: tree + neural + statistical. Weight by CV score, not LB score. Stacking with a meta-learner often helps." },
        { step: "Final Week: Submissions", detail: "Select 2 diverse submissions. Don't overfit to LB — a model with lower LB but higher CV often wins. Shake-up protection." },
      ].map(s => (
        <div key={s.step} style={{ background: "#16213e", borderLeft: "3px solid #5a7ae3", borderRadius: "0 8px 8px 0", padding: "0.8rem 1rem", marginBottom: 8 }}>
          <div style={{ fontWeight: 600, color: "#7ec8e3", marginBottom: 4 }}>{s.step}</div>
          <P>{s.detail}</P>
        </div>
      ))}

      <H3>Validation Strategy for Time Series</H3>
      <Warn>Using random CV on time series = data leakage. Your CV score will be optimistic and you'll overfit to the test set structure.</Warn>
      <CodeBlock code={`# ── Purged Walk-Forward Validation ────────────────────
# Gap prevents leakage when features use future dates in feature eng.
from sklearn.model_selection import TimeSeriesSplit

tscv = TimeSeriesSplit(n_splits=5, gap=7)  # 7-day gap for daily data

scores = []
for fold, (train_idx, val_idx) in enumerate(tscv.split(X)):
    X_tr, X_val = X.iloc[train_idx], X.iloc[val_idx]
    y_tr, y_val = y.iloc[train_idx], y.iloc[val_idx]
    
    model.fit(X_tr, y_tr)
    pred = model.predict(X_val)
    scores.append(rmse(y_val, pred))

print(f"CV RMSE: {np.mean(scores):.4f} ± {np.std(scores):.4f}")

# ── Anti-leakage checklist ─────────────────────────────
# 1. No future data in features (shift all lags by prediction horizon)
# 2. StandardScaler fit only on train fold, not full data
# 3. Target encoding computed only on train fold
# 4. Holiday features: use known holiday calendar (safe)`} />

      <H3>Ensemble Strategy</H3>
      <P>Best-performing Kaggle solutions almost always ensemble multiple diverse models. Diversity matters more than individual model quality.</P>
      <CodeBlock code={`# ── Weighted Average Ensemble ─────────────────────────
# Weights inversely proportional to CV RMSE
cv_scores = {'lgbm': 0.8234, 'xgb': 0.8412, 'lstm': 0.8901}
total_inv = sum(1/v for v in cv_scores.values())
weights = {k: (1/v)/total_inv for k, v in cv_scores.items()}

preds_ensemble = sum(weights[m] * preds[m] for m in weights)

# ── Stacking (meta-learning) ───────────────────────────
from sklearn.linear_model import Ridge

# Level 1: train base models, generate OOF predictions
# Level 2: train Ridge on OOF predictions → meta-learner
meta_X_train = np.column_stack([oof_lgbm, oof_xgb, oof_lstm])
meta_model = Ridge(alpha=0.01)
meta_model.fit(meta_X_train, y_train)
meta_pred = meta_model.predict(np.column_stack([pred_lgbm, pred_xgb, pred_lstm]))`} />
    </div>
  );
}

function S12() {
  const libs = [
    { name: "statsmodels", use: "ARIMA, SARIMAX, stationarity tests", install: "pip install statsmodels" },
    { name: "pmdarima", use: "auto_arima, AutoARIMA grid search", install: "pip install pmdarima" },
    { name: "Prophet", use: "Facebook's forecasting (trend + seasonality + holiday)", install: "pip install prophet" },
    { name: "PyTorch + PyTorch-Forecasting", use: "LSTM, TCN, Temporal Fusion Transformer", install: "pip install pytorch-forecasting" },
    { name: "Darts", use: "Unified API for all TS models (classical + DL)", install: "pip install darts" },
    { name: "sktime", use: "scikit-learn compatible TS transformers and classifiers", install: "pip install sktime" },
    { name: "pywt", use: "Wavelet transforms (CWT, DWT, denoising)", install: "pip install PyWavelets" },
    { name: "scipy.signal", use: "FFT, spectrogram, Welch PSD, signal processing", install: "pip install scipy" },
    { name: "Neuralforecast", use: "Informer, Autoformer, PatchTST, N-BEATS implementations", install: "pip install neuralforecast" },
    { name: "lightgbm + SHAP", use: "Gradient boosting + feature importance for TS", install: "pip install lightgbm shap" },
  ];

  return (
    <div>
      <H2>💻 Section 12: Implementation Guide</H2>

      <H3>Essential Python Libraries</H3>
      <Grid cols={2}>
        {libs.map(l => (
          <div key={l.name} style={{ background: "#16213e", border: "1px solid #2a3a5a", borderRadius: 8, padding: "0.8rem" }}>
            <div style={{ fontWeight: 700, color: "#7ec8e3", fontFamily: "monospace", fontSize: 14 }}>{l.name}</div>
            <div style={{ color: "#90b8d8", fontSize: 12, margin: "3px 0" }}>{l.use}</div>
            <div style={{ fontFamily: "monospace", fontSize: 11, color: "#555", background: "#0d0d1a", padding: "3px 8px", borderRadius: 4 }}>{l.install}</div>
          </div>
        ))}
      </Grid>

      <H3>Complete Training Pipeline (PyTorch)</H3>
      <CodeBlock code={`import torch
import torch.nn as nn
import numpy as np
from torch.utils.data import Dataset, DataLoader

# ── Dataset ────────────────────────────────────────────
class TimeSeriesDataset(Dataset):
    def __init__(self, data, lookback=96, horizon=24):
        self.X, self.y = [], []
        for i in range(len(data) - lookback - horizon + 1):
            self.X.append(data[i:i+lookback])
            self.y.append(data[i+lookback:i+lookback+horizon])
        self.X = torch.FloatTensor(np.array(self.X))
        self.y = torch.FloatTensor(np.array(self.y))
    def __len__(self): return len(self.X)
    def __getitem__(self, i): return self.X[i], self.y[i]

# ── Training Loop ──────────────────────────────────────
def train_model(model, train_loader, val_loader,
                n_epochs=100, patience=10, lr=1e-4):
    optimizer = torch.optim.Adam(model.parameters(), lr=lr, weight_decay=1e-5)
    scheduler = torch.optim.lr_scheduler.ReduceLROnPlateau(optimizer, patience=5)
    criterion = nn.MSELoss()
    best_val = float('inf')
    no_improve = 0
    
    for epoch in range(n_epochs):
        model.train()
        train_loss = 0
        for X, y in train_loader:
            optimizer.zero_grad()
            pred = model(X)
            loss = criterion(pred, y)
            loss.backward()
            nn.utils.clip_grad_norm_(model.parameters(), 1.0)  # grad clipping!
            optimizer.step()
            train_loss += loss.item()
        
        model.eval()
        with torch.no_grad():
            val_loss = sum(criterion(model(X), y).item() for X, y in val_loader)
        
        scheduler.step(val_loss)
        
        if val_loss < best_val:
            best_val = val_loss
            torch.save(model.state_dict(), 'best_model.pt')
            no_improve = 0
        else:
            no_improve += 1
            if no_improve >= patience:
                print(f"Early stopping at epoch {epoch}")
                break
        
        print(f"Epoch {epoch}: train={train_loss/len(train_loader):.4f}, val={val_loss/len(val_loader):.4f}")
    
    model.load_state_dict(torch.load('best_model.pt'))  # restore best
    return model

# ── Normalization (important for time series!) ─────────
class RevIN(nn.Module):
    """Reversible Instance Normalization — prevents distribution shift"""
    def __init__(self, num_features, eps=1e-5):
        super().__init__()
        self.eps = eps
        self.affine_weight = nn.Parameter(torch.ones(num_features))
        self.affine_bias   = nn.Parameter(torch.zeros(num_features))
    def forward(self, x, mode='norm'):
        if mode == 'norm':
            self.mean = x.mean(dim=1, keepdim=True).detach()
            self.std  = x.std(dim=1, keepdim=True).detach() + self.eps
            x = (x - self.mean) / self.std
            return x * self.affine_weight + self.affine_bias
        else:  # denorm
            x = (x - self.affine_bias) / (self.affine_weight + self.eps)
            return x * self.std + self.mean`} />

      <H3>Hyperparameter Tuning with Optuna</H3>
      <CodeBlock code={`import optuna

def objective(trial):
    # Suggest hyperparameters
    lr = trial.suggest_float('lr', 1e-5, 1e-2, log=True)
    d_model = trial.suggest_categorical('d_model', [64, 128, 256])
    n_heads = trial.suggest_categorical('n_heads', [4, 8])
    n_layers = trial.suggest_int('n_layers', 2, 6)
    patch_len = trial.suggest_categorical('patch_len', [8, 16, 32])
    dropout = trial.suggest_float('dropout', 0.0, 0.3)
    
    model = PatchTST(d_model=d_model, n_heads=n_heads,
                     n_layers=n_layers, patch_len=patch_len,
                     dropout=dropout)
    
    val_loss = train_and_evaluate(model, lr=lr)
    return val_loss

study = optuna.create_study(direction='minimize')
study.optimize(objective, n_trials=50, n_jobs=1)
print("Best params:", study.best_params)`} />

      <H3>Key Training Tips</H3>
      {[
        { tip: "Always normalize per instance or per series", detail: "Global normalization causes distribution shift at inference. Use RevIN or z-score per training window." },
        { tip: "Gradient clipping is essential for RNNs", detail: "Clip gradients to max norm 1.0. Without it, exploding gradients crash training." },
        { tip: "GPU memory: use mixed precision", detail: "torch.cuda.amp.autocast() cuts memory ~2x. Enable with GradScaler for loss scaling." },
        { tip: "Walk-forward validation, not random splits", detail: "Validate on the same temporal structure as deployment. Shuffle kills temporal ordering." },
      ].map(t => (
        <div key={t.tip} style={{ background: "#16213e", borderLeft: "3px solid #5a7ae3", borderRadius: "0 8px 8px 0", padding: "0.7rem 1rem", marginBottom: 8 }}>
          <div style={{ fontWeight: 600, color: "#7ec8e3", marginBottom: 3 }}>{t.tip}</div>
          <div style={{ color: "#90b8d8", fontSize: 13 }}>{t.detail}</div>
        </div>
      ))}
    </div>
  );
}

function S13() {
  const [openQ, setOpenQ] = useState(null);
  const questions = [
    {
      cat: "Conceptual", c: "#7ec8e3",
      qs: [
        { q: "What is the difference between stationarity and ergodicity?", a: "Stationarity: statistical properties (mean, variance) constant over time. Ergodicity: time average = ensemble average — a single long realization is statistically representative. Ergodicity is required for parameter estimation from a single series. Most time series modeling assumes both." },
        { q: "Why does ARIMA require stationarity?", a: "ARIMA estimates constant parameters (AR coefficients, MA coefficients). If the series is non-stationary (changing mean/variance), these parameters change over time, making the model unstable and predictions unreliable. Differencing makes the parameters time-invariant." },
        { q: "What's the difference between seasonality and cyclic patterns?", a: "Seasonality: fixed, known period (weekly, monthly, annual). Cycles: irregular duration, typically longer than seasonality (economic cycles = years). Seasonality is predictable and periodic; cycles are not fixed in period and harder to model." },
        { q: "Why can't we use random train/test split for time series?", a: "Data leakage: if test data precedes some training data, the model 'sees the future.' This inflates CV scores but fails in deployment. Real-world prediction is always forward in time — validation must replicate this." },
      ]
    },
    {
      cat: "Mathematical", c: "#bb86fc",
      qs: [
        { q: "Derive the ACF of an MA(q) process.", a: "For Xₜ = εₜ + θ₁εₜ₋₁ + ... + θqεₜ₋q:\nγ(k) = Cov(Xₜ, Xₜ₋k) = σ²Σᵢ θᵢθᵢ₊k for k=0,1,...,q; 0 for k>q.\nHence ρ(k) = 0 for k > q — this is the 'cutoff' property used to identify MA order." },
        { q: "What is the Nyquist-Shannon sampling theorem and why does it matter?", a: "To reconstruct a signal with maximum frequency fmax, must sample at fs ≥ 2fmax. Sampling below this causes aliasing: high-frequency components appear as lower frequencies. For ECG at 250Hz, max detectable frequency = 125Hz. EEG beta rhythm (~30Hz) requires fs ≥ 60Hz." },
        { q: "Explain the attention score computation and why we scale by √d.", a: "Attention = Softmax(QKᵀ/√d)V. Without √d scaling: for d-dimensional vectors, dot product QKᵀ ≈ d (grows with dimension). Large dot products push Softmax into saturation regions (near 0 or 1), causing vanishing gradients. Dividing by √d keeps variance of dot products ≈ 1." },
      ]
    },
    {
      cat: "Coding", c: "#6fcf97",
      qs: [
        { q: "How do you detect and handle data leakage in a time series feature pipeline?", a: "Key rule: any feature computed from future data is leakage.\n• Lag features: shift by horizon (lag-7 for 7-day-ahead prediction → use lag ≥ 7)\n• Rolling features: use .shift(1) after .rolling() — otherwise current value is included\n• Train/val scalers: fit only on train fold, transform both\n• Target encoding: compute only from in-fold training data\nValidation: if your CV score is suspiciously high, you likely have leakage." },
        { q: "Implement a simple ARIMA pipeline from scratch (code).", a: `from statsmodels.tsa.arima.model import ARIMA
from statsmodels.tsa.stattools import adfuller
import pandas as pd, numpy as np

ts = pd.read_csv('data.csv', index_col='date', parse_dates=True)['value']

# 1. Check stationarity
result = adfuller(ts)
print(f"ADF p-value: {result[1]:.4f}")  # < 0.05 = stationary

# 2. Difference if needed
d = 0
ts_diff = ts.copy()
while adfuller(ts_diff)[1] > 0.05:
    ts_diff = ts_diff.diff().dropna(); d += 1

# 3. Fit ARIMA
model = ARIMA(ts, order=(2, d, 2)).fit()
print(model.summary())

# 4. Forecast
fc = model.forecast(steps=30)` },
      ]
    },
  ];

  return (
    <div>
      <H2>🎤 Section 13: Interview Q&A</H2>
      <Tip>These questions cover ML engineer and data scientist interviews at FAANG, quant funds, and ML research labs. Study the conceptual understanding, not just the answers.</Tip>

      {questions.map(cat => (
        <div key={cat.cat} style={{ marginBottom: "2rem" }}>
          <div style={{ color: cat.c, fontWeight: 700, fontSize: 16, marginBottom: 12, borderLeft: `3px solid ${cat.c}`, paddingLeft: 10 }}>{cat.cat} Questions</div>
          {cat.qs.map((item, i) => {
            const key = `${cat.cat}-${i}`;
            return (
              <div key={key} style={{ background: "#16213e", border: "1px solid #2a3a5a", borderRadius: 8, marginBottom: 8, overflow: "hidden" }}>
                <div onClick={() => setOpenQ(openQ === key ? null : key)}
                  style={{ padding: "0.9rem 1rem", cursor: "pointer", color: "#e8e8f0", fontWeight: 500 }}>
                  ❓ {item.q}
                  <span style={{ float: "right", color: "#555" }}>{openQ === key ? "▲" : "▼"}</span>
                </div>
                {openQ === key && (
                  <div style={{ borderTop: `1px solid ${cat.c}30`, padding: "0.9rem 1rem", background: "#0d1220" }}>
                    <div style={{ color: "#90b8d8", fontSize: 14, lineHeight: 1.7, whiteSpace: "pre-line", fontFamily: item.q.includes("code") ? "monospace" : "inherit" }}>
                      ✅ {item.a}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function S14() {
  const ideas = [
    {
      title: "Wavelet + CNN Hybrid for Non-Stationary Biomedical Signals",
      novelty: "Most DL models for EEG/ECG use raw signal or fixed-window FFT. Wavelet+CNN captures both local frequency content (CWT) and temporal evolution. Multi-resolution scalogram as multi-channel image input.",
      datasets: ["PhysioNet EEG Motor Imagery", "MIT-BIH ECG Arrhythmia", "PhysioNet 2016 Heart Sound"],
      eval: "AUROC, sensitivity at 95% specificity (clinical standard)",
      publish: "IEEE TBME, Computers in Biology and Medicine, NeurIPS Workshop on ML4H",
      c: "#bb86fc"
    },
    {
      title: "Hybrid ARIMA + Transformer (Statistical + Neural)",
      novelty: "ARIMA captures linear trend/seasonality explicitly (interpretable). Residuals fed to Transformer to model complex non-linear patterns. Like N-BEATS but with statistical backbone. Better for low-data regimes.",
      datasets: ["M4 Competition (100K series)", "M5 Hierarchical Retail", "ETT Energy"],
      eval: "sMAPE, OWA (M4 official metric), WRMSSE (M5)",
      publish: "ICML, NeurIPS, International Journal of Forecasting",
      c: "#7ec8e3"
    },
    {
      title: "Spectrogram + Vision Transformer (ViT) for Audio Time Series",
      novelty: "Convert mel-spectrogram to patches (like image ViT). Self-attention across frequency-time patches captures long-range audio dependencies. Audio is 2D in frequency-time space — ViT is the natural fit.",
      datasets: ["UrbanSound8K", "Google AudioSet", "DCASE 2024 Challenge"],
      eval: "mAP (AudioSet), top-1/5 accuracy",
      publish: "ICASSP, INTERSPEECH, NeurIPS Audio Workshop",
      c: "#f2994a"
    },
    {
      title: "Contrastive Learning for Time Series (Self-Supervised)",
      novelty: "No labels needed: augment time series (cropping, jitter, permutation) → contrastive loss pushes same-series augmentations together, different series apart. Pre-train on unlabeled data → fine-tune on small labeled set.",
      datasets: ["HAR (transfer to new activities)", "PhysioNet (pre-train on large, fine-tune on rare condition)", "Industrial sensor data"],
      eval: "Linear probe accuracy, few-shot classification, transfer learning efficiency",
      publish: "ICLR, ICML, NeurIPS",
      c: "#6fcf97"
    },
    {
      title: "Foundation Models for Time Series (Zero-Shot Forecasting)",
      novelty: "Pre-train one model on thousands of diverse time series → zero-shot or few-shot to new domains. Like GPT for text, but for temporal sequences. TimesFM (Google), Chronos (Amazon), MOIRAI (Salesforce) are early versions.",
      datasets: ["Monash Archive (58 datasets)", "LOTSA (large open time series archive)", "Custom domain adaptation"],
      eval: "Zero-shot MSE vs. supervised baseline, cross-domain generalization",
      publish: "ICLR 2025, NeurIPS 2025, ICML",
      c: "#f2c94c"
    },
    {
      title: "Anomaly Detection with Self-Supervised Transformers",
      novelty: "Pre-train Transformer to reconstruct normal time series (masked autoencoder). Anomalies = high reconstruction error. No anomaly labels needed during training. Combine with statistical threshold (SPOT) for adaptive detection.",
      datasets: ["SMD (Server Machine Dataset)", "SMAP/MSL (NASA satellite)", "SWAT (industrial control system)"],
      eval: "F1, precision/recall at various thresholds, point-adjust F1",
      publish: "KDD, AAAI, WWW",
      c: "#eb5757"
    },
  ];

  return (
    <div>
      <H2>🔬 Section 14: Advanced Research Ideas</H2>
      <P>These are concrete, publishable research directions that extend the methods in this guide. Each has clear novelty, available data, and realistic implementation paths.</P>

      {ideas.map(idea => (
        <div key={idea.title} style={{ background: "#16213e", border: `1px solid ${idea.c}40`, borderRadius: 12, padding: "1.2rem", marginBottom: "1.2rem" }}>
          <div style={{ fontWeight: 700, color: idea.c, fontSize: 16, marginBottom: 10 }}>{idea.title}</div>
          <div style={{ marginBottom: 8 }}>
            <div style={{ color: "#888", fontSize: 12, fontWeight: 600, textTransform: "uppercase", marginBottom: 4 }}>Novelty & Approach</div>
            <P>{idea.novelty}</P>
          </div>
          <Grid cols={3}>
            <div>
              <div style={{ color: "#888", fontSize: 11, fontWeight: 600, textTransform: "uppercase", marginBottom: 4 }}>Datasets</div>
              {idea.datasets.map(d => <div key={d} style={{ color: "#90b8d8", fontSize: 12, marginBottom: 2 }}>📦 {d}</div>)}
            </div>
            <div>
              <div style={{ color: "#888", fontSize: 11, fontWeight: 600, textTransform: "uppercase", marginBottom: 4 }}>Evaluation</div>
              <div style={{ color: "#90b8d8", fontSize: 12 }}>{idea.eval}</div>
            </div>
            <div>
              <div style={{ color: "#888", fontSize: 11, fontWeight: 600, textTransform: "uppercase", marginBottom: 4 }}>Target Venues</div>
              <div style={{ color: "#90b8d8", fontSize: 12 }}>{idea.publish}</div>
            </div>
          </Grid>
        </div>
      ))}

      <H3>Implementation Starting Point for Any Research Idea</H3>
      <CodeBlock code={`# Universal research experiment template
# 1. Baseline: reproduce existing SOTA on standard benchmark
# 2. Ablation: remove your proposed component → measure drop
# 3. Full model: add your component → measure improvement  
# 4. Cross-dataset: validate on 3+ datasets (avoid cherry-picking)
# 5. Statistical significance: report mean ± std over 5 seeds

import random, numpy as np, torch

def set_seed(seed=42):
    random.seed(seed); np.random.seed(seed)
    torch.manual_seed(seed); torch.cuda.manual_seed_all(seed)
    torch.backends.cudnn.deterministic = True

results = {model: [] for model in ['baseline', 'ablation', 'proposed']}
for seed in [42, 123, 456, 789, 2024]:
    set_seed(seed)
    for model_name in results:
        results[model_name].append(evaluate(train(model_name)))

for name, scores in results.items():
    print(f"{name}: {np.mean(scores):.4f} ± {np.std(scores):.4f}")`} />
    </div>
  );
}

const SECTION_COMPONENTS = { 1: S1, 2: S2, 3: S3, 4: S4, 5: S5, 6: S6, 7: S7, 8: S8, 9: S9, 10: S10, 11: S11, 12: S12, 13: S13, 14: S14 };

export default function App() {
  const [active, setActive] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const ActiveSection = SECTION_COMPONENTS[active];

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#0a0a14", fontFamily: "'Segoe UI', system-ui, sans-serif", color: "#e0e0f0" }}>
      {/* Sidebar */}
      <div style={{
        width: sidebarOpen ? 220 : 56, background: "#0f0f1e", borderRight: "1px solid #1e2a4a",
        flexShrink: 0, transition: "width 0.25s", overflow: "hidden", position: "sticky", top: 0, height: "100vh", overflowY: "auto"
      }}>
        <div style={{ padding: "1rem", borderBottom: "1px solid #1e2a4a", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {sidebarOpen && <div style={{ fontSize: 13, fontWeight: 700, color: "#7ec8e3", letterSpacing: 1 }}>TIME SERIES GUIDE</div>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{ background: "none", border: "none", color: "#7ec8e3", cursor: "pointer", fontSize: 18, padding: 4, flexShrink: 0 }}>
            {sidebarOpen ? "◀" : "▶"}
          </button>
        </div>
        <div style={{ padding: "0.5rem 0" }}>
          {NAV.map(n => (
            <div key={n.id} onClick={() => setActive(n.id)}
              style={{
                padding: "0.6rem 1rem", cursor: "pointer", display: "flex", alignItems: "center", gap: 10,
                background: active === n.id ? "#1e2e6a" : "none", borderLeft: active === n.id ? "3px solid #7ec8e3" : "3px solid transparent",
                transition: "all 0.15s", whiteSpace: "nowrap"
              }}>
              <span style={{ fontSize: 16, flexShrink: 0 }}>{n.icon}</span>
              {sidebarOpen && (
                <span style={{ fontSize: 13, color: active === n.id ? "#7ec8e3" : "#888", fontWeight: active === n.id ? 600 : 400 }}>
                  S{n.id}. {n.short}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, padding: "2rem", overflowY: "auto", maxWidth: 900 }}>
        <ActiveSection />
        {/* Navigation buttons */}
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "2rem", paddingTop: "1rem", borderTop: "1px solid #1e2a4a" }}>
          <button onClick={() => setActive(Math.max(1, active - 1))} disabled={active === 1}
            style={{ background: "#16213e", border: "1px solid #2a3a5a", color: "#7ec8e3", borderRadius: 8, padding: "8px 20px", cursor: active === 1 ? "not-allowed" : "pointer", opacity: active === 1 ? 0.4 : 1 }}>
            ← Previous
          </button>
          <span style={{ color: "#555", fontSize: 13, alignSelf: "center" }}>Section {active} / {NAV.length}</span>
          <button onClick={() => setActive(Math.min(NAV.length, active + 1))} disabled={active === NAV.length}
            style={{ background: "#16213e", border: "1px solid #2a3a5a", color: "#7ec8e3", borderRadius: 8, padding: "8px 20px", cursor: active === NAV.length ? "not-allowed" : "pointer", opacity: active === NAV.length ? 0.4 : 1 }}>
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}
