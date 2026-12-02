
document.addEventListener('DOMContentLoaded', () => {
	const gameBoard = document.getElementById('gameBoard');
	const basket = document.getElementById('basket');
	const scoreDisplay = document.getElementById('score');
	const livesDisplay = document.getElementById('lives');
	const gameOverScreen = document.getElementById('gameOverScreen');
	const finalScore = document.getElementById('finalScore');
	const btnRestart = document.getElementById('btnRestart');

	// State Game
	let score = 0;
	let lives = 3;
	let IsGameOver = false;
	let basketX = 185;
	const basketSpeed = 25;
	const gemsPool = ['💎', '✨', '⭐', '🔮'];

	// Interval Loop ID
	let spawnIntervalId;
	let gameLoopId;

	// 1. Logika Pergerakan Keranjang
	document.addEventListener('keydown', (e) => {
		if (IsGameOver) return;

		const boardWidth = gameBoard.offsetWidth;
		const basketWidth = basket.offsetWidth;

		if (e.key === 'ArrowLeft' || e.key === 'a') {
			basketX = Math.max(0, basketX - basketSpeed);
		} else if (e.key === 'ArrowRight' || e.key === 'd') {
			basketX = Math.min(boardWidth - basketWidth, basketX + basketSpeed);
		}

		basket.style.left = `${basketX}px`;
		basket.style.transform = 'none';
	});

	// 2. Fungsi Membuat Permata Jatuh secara Acak
	function spawnGem() {
		if (IsGameOver) return;

		const gem = document.createElement('div');
		gem.classList.add('gem');
		gem.textContent = gemsPool[Math.floor(Math.random() * gemsPool.length)];

		const boardWidth = gameBoard.offsetWidth;
		gem.style.left = `${Math.random() * (boardWidth - 30)}px`;
		gem.style.top = '0px';

		gameBoard.appendChild(gem);

		let gemY = 0;
		const fallSpeed = 3 + Math.random() * 4;

		function fall() {
			if (IsGameOver) {
				gem.remove();
				return;
			}

			gemY += fallSpeed;
			gem.style.top = `${gemY}px`;

			const boardHeight = gameBoard.offsetHeight;
			const basketTop = basket.offsetTop;
			const gemLeft = gem.offsetLeft;

			// KONDISI 1: Terperangkap oleh basket
			if (gemY >= basketTop - 25 && gemY <= basketTop &&
				gemLeft >= basketX - 15 &&
				gemLeft <= basketX + basket.offsetWidth) {
				score += 10;
				scoreDisplay.textContent = score;
				gem.remove();
				return;
			}

			// KONDISI 2: Melewati batas bawah
			if (gemY >= boardHeight) {
				lives--;
				updateLivesDisplay();
				gem.remove();

				if (lives <= 0) {
					endGame();
				}
				return;
			}

			gameLoopId = requestAnimationFrame(fall);
		}

		gameLoopId = requestAnimationFrame(fall);
	}

	// 3. Memperbarui Tampilan Nyawa
	function updateLivesDisplay() {
		let hearts = '';
		for (let i = 0; i < lives; i++) {
			hearts += '♥';
		}
		livesDisplay.textContent = hearts || '☠';
	}

	// 4. Fungsi Menghentikan Game
	function endGame() {
		IsGameOver = true;
		clearInterval(spawnIntervalId);
		finalScore.textContent = score;
		gameOverScreen.classList.add('show');
	}

	// 5. Memulai/Mereset Ulang Game
	function startGame() {
		cancelAnimationFrame(gameLoopId);
		clearInterval(spawnIntervalId);

		score = 0;
		lives = 3;
		IsGameOver = false;
		basketX = (gameBoard.offsetWidth / 2) - (basket.offsetWidth / 2);

		scoreDisplay.textContent = score;
		updateLivesDisplay();
		basket.style.left = `${basketX}px`;
		gameOverScreen.classList.remove('show');

		document.querySelectorAll('.gem').forEach(gem => gem.remove());

		spawnIntervalId = setInterval(spawnGem, 1000);
	}

	// Event Listener untuk Tombol Restart
	btnRestart.addEventListener('click', startGame);

	// Jalankan Game Pertama Kali
	startGame();
});
