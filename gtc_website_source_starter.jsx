export default function GTCWebsiteStarter() {
  const trainingList = [
    {
      title: 'Leadership Excellence',
      category: 'Leadership',
      progress: 85,
    },
    {
      title: 'Service Excellence',
      category: 'Customer Service',
      progress: 60,
    },
    {
      title: 'Kitchen SOP Training',
      category: 'Operational',
      progress: 95,
    },
  ];

  const leaderboard = [
    {
      name: 'Andi Saputra',
      point: 5240,
      rank: 1,
      area: 'Medan',
    },
    {
      name: 'Rina Putri',
      point: 4980,
      rank: 2,
      area: 'Binjai',
    },
    {
      name: 'Kevin Samuel',
      point: 4710,
      rank: 3,
      area: 'Aceh',
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-black/90 backdrop-blur border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-black tracking-wide bg-gradient-to-r from-pink-500 to-cyan-400 bg-clip-text text-transparent">
              GTC
            </h1>
            <p className="text-xs text-zinc-400">Gacoan Training Class</p>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button className="hover:text-pink-400 transition">Home</button>
            <button className="hover:text-pink-400 transition">Training</button>
            <button className="hover:text-pink-400 transition">Quiz</button>
            <button className="hover:text-pink-400 transition">Leaderboard</button>
            <button className="bg-gradient-to-r from-pink-500 to-cyan-400 text-black px-5 py-2 rounded-2xl font-extrabold hover:scale-105 transition">
              Login
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-zinc-900 border border-pink-500 rounded-full px-5 py-2 mb-6">
              <span>🔥</span>
              <p className="font-bold text-sm">Regional 5 Training Platform</p>
            </div>

            <h1 className="text-6xl font-black leading-tight mb-6">
              Gacoan
              <span className="bg-gradient-to-r from-pink-500 to-cyan-400 bg-clip-text text-transparent">
                {' '}Training Class
              </span>
            </h1>

            <p className="text-zinc-400 text-lg leading-relaxed mb-8">
              Platform training online untuk Crew Regional 5 dengan sistem leaderboard, quiz, point, sertifikat digital, dan competition ranking realtime.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-gradient-to-r from-pink-500 to-cyan-400 text-black px-8 py-4 rounded-2xl font-black text-lg hover:scale-105 transition">
                Start Training
              </button>

              <button className="border border-zinc-700 hover:border-pink-500 px-8 py-4 rounded-2xl font-bold transition">
                View Ranking
              </button>
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-[40px] p-6 shadow-2xl">
            <div className="bg-gradient-to-r from-pink-500 to-cyan-400 rounded-3xl p-6 text-black mb-6">
              <h2 className="text-3xl font-black mb-2">Crew Dashboard</h2>
              <p className="font-semibold">Welcome back, Herman 👋</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-black rounded-3xl p-5 border border-pink-500">
                <p className="text-zinc-400 text-sm">Current Rank</p>
                <h3 className="text-4xl font-black text-pink-400">#12</h3>
              </div>

              <div className="bg-black rounded-3xl p-5 border border-cyan-400">
                <p className="text-zinc-400 text-sm">Total Point</p>
                <h3 className="text-4xl font-black text-cyan-400">1,240</h3>
              </div>
            </div>

            <div className="bg-black rounded-3xl p-5 border border-zinc-700">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-black">Progress Training</h3>
                <span className="bg-pink-500 px-3 py-1 rounded-full text-sm font-bold">
                  Active
                </span>
              </div>

              <div className="w-full bg-zinc-800 rounded-full h-4 mb-3">
                <div className="bg-gradient-to-r from-pink-500 to-cyan-400 h-4 rounded-full w-[78%]"></div>
              </div>

              <p className="text-zinc-400">78% Completed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-black mb-4">
            Platform Features
          </h2>
          <p className="text-zinc-400 text-lg">
            Sistem training modern untuk meningkatkan performance crew.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-zinc-900 rounded-3xl p-6 border border-pink-500 hover:scale-105 transition">
            <div className="text-5xl mb-4">📚</div>
            <h3 className="text-2xl font-black mb-2">Training Class</h3>
            <p className="text-zinc-400">
              Materi leadership, SOP, service excellence, dan operational.
            </p>
          </div>

          <div className="bg-zinc-900 rounded-3xl p-6 border border-cyan-400 hover:scale-105 transition">
            <div className="text-5xl mb-4">📝</div>
            <h3 className="text-2xl font-black mb-2">Quiz System</h3>
            <p className="text-zinc-400">
              Multiple choice, auto score, timer, dan ranking realtime.
            </p>
          </div>

          <div className="bg-zinc-900 rounded-3xl p-6 border border-pink-500 hover:scale-105 transition">
            <div className="text-5xl mb-4">🏆</div>
            <h3 className="text-2xl font-black mb-2">Leaderboard</h3>
            <p className="text-zinc-400">
              Ranking crew, store, area, dan regional competition.
            </p>
          </div>

          <div className="bg-zinc-900 rounded-3xl p-6 border border-cyan-400 hover:scale-105 transition">
            <div className="text-5xl mb-4">🎖</div>
            <h3 className="text-2xl font-black mb-2">Certificate</h3>
            <p className="text-zinc-400">
              Sertifikat digital otomatis dengan QR verification.
            </p>
          </div>
        </div>
      </section>

      {/* Training Section */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-5xl font-black mb-2">Active Training</h2>
            <p className="text-zinc-400">Training yang sedang berjalan.</p>
          </div>

          <button className="bg-gradient-to-r from-pink-500 to-cyan-400 text-black px-6 py-3 rounded-2xl font-black hover:scale-105 transition">
            + New Training
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {trainingList.map((item, index) => (
            <div
              key={index}
              className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800 hover:border-pink-500 transition"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="bg-pink-500 text-black px-4 py-1 rounded-full text-sm font-black">
                  {item.category}
                </span>

                <span className="text-cyan-400 font-black">
                  {item.progress}%
                </span>
              </div>

              <h3 className="text-3xl font-black mb-4">
                {item.title}
              </h3>

              <div className="w-full bg-zinc-800 rounded-full h-3 mb-4">
                <div
                  className="bg-gradient-to-r from-pink-500 to-cyan-400 h-3 rounded-full"
                  style={{ width: `${item.progress}%` }}
                ></div>
              </div>

              <button className="w-full bg-black border border-zinc-700 hover:border-cyan-400 rounded-2xl py-3 font-bold transition">
                Open Training
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Leaderboard */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="bg-zinc-900 rounded-[40px] p-8 border border-zinc-800 shadow-2xl">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-5xl font-black mb-2 text-pink-400">
                Leaderboard
              </h2>
              <p className="text-zinc-400">Top performer Regional 5.</p>
            </div>

            <div className="bg-black rounded-2xl px-5 py-3 border border-zinc-700">
              <p className="font-black text-cyan-400">Realtime Ranking</p>
            </div>
          </div>

          <div className="space-y-5">
            {leaderboard.map((user) => (
              <div
                key={user.rank}
                className="bg-black rounded-3xl p-6 border border-zinc-700 flex items-center justify-between hover:border-pink-500 transition"
              >
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-pink-500 to-cyan-400 flex items-center justify-center text-black text-2xl font-black">
                    {user.rank}
                  </div>

                  <div>
                    <h3 className="text-2xl font-black">{user.name}</h3>
                    <p className="text-zinc-400">{user.area}</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-4xl font-black text-cyan-400">
                    {user.point}
                  </p>
                  <p className="text-zinc-400">Points</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-black bg-gradient-to-r from-pink-500 to-cyan-400 bg-clip-text text-transparent">
              GTC
            </h2>
            <p className="text-zinc-400">
              Gacoan Training Class Regional 5
            </p>
          </div>

          <div className="text-zinc-500 text-sm text-center md:text-right">
            © 2026 Gacoan Training Class.
            <br />
            Learn • Compete • Level Up
          </div>
        </div>
      </footer>
    </div>
  );
}
