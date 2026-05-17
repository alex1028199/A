package com.game.core;

public class Main {
    public static void main(String[] args) {
        try {
            Engine.IGameLogic gameLogic = new DummyGame();
            Engine gameEngine = new Engine("High Fidelity 3D Game", 1280, 720, true, gameLogic);
            gameEngine.start();
        } catch (Exception excp) {
            excp.printStackTrace();
            System.exit(-1);
        }
    }
}
