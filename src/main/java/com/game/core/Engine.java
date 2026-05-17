package com.game.core;

public class Engine implements Runnable {
    public static final int TARGET_FPS = 60;
    public static final int TARGET_UPS = 60;

    private final Window window;
    private final Thread gameLoopThread;
    private final IGameLogic gameLogic;

    public Engine(String windowTitle, int width, int height, boolean vSync, IGameLogic gameLogic) {
        this.window = new Window(windowTitle, width, height, vSync);
        this.gameLogic = gameLogic;
        this.gameLoopThread = new Thread(this, "GAME_LOOP_THREAD");
    }

    public void start() {
        gameLoopThread.start();
    }

    @Override
    public void run() {
        try {
            init();
            gameLoop();
        } catch (Exception excp) {
            excp.printStackTrace();
        } finally {
            cleanup();
        }
    }

    protected void init() throws Exception {
        window.init();
        gameLogic.init(window);
    }

    protected void gameLoop() {
        float elapsedTime;
        float accumulator = 0f;
        float interval = 1f / TARGET_UPS;

        boolean running = true;
        long lastTime = System.nanoTime();

        while (running && !window.windowShouldClose()) {
            long currentTime = System.nanoTime();
            elapsedTime = (currentTime - lastTime) / 1_000_000_000.0f;
            lastTime = currentTime;

            accumulator += elapsedTime;

            input();

            while (accumulator >= interval) {
                update(interval);
                accumulator -= interval;
            }

            render();

            if (!window.vSync()) {
                sync();
            }
        }
    }

    private void sync() {
        float loopSlot = 1f / TARGET_FPS;
        double endTime = System.nanoTime() / 1_000_000_000.0 + loopSlot;
        while (System.nanoTime() / 1_000_000_000.0 < endTime) {
            try {
                Thread.sleep(1);
            } catch (InterruptedException ie) {
            }
        }
    }

    protected void input() {
        gameLogic.input(window);
    }

    protected void update(float interval) {
        gameLogic.update(interval, window);
    }

    protected void render() {
        gameLogic.render(window);
        window.update();
    }

    protected void cleanup() {
        gameLogic.cleanup();
        window.cleanup();
    }

    public interface IGameLogic {
        void init(Window window) throws Exception;
        void input(Window window);
        void update(float interval, Window window);
        void render(Window window);
        void cleanup();
    }
}
