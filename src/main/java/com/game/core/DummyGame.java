package com.game.core;

import com.game.animation.AnimationGraph;
import com.game.entity.Player;
import com.game.input.InputHandler;
import com.game.render.Renderer;
import com.game.render.ThirdPersonCamera;
import com.game.world.Terrain;
import org.joml.Vector2f;
import org.joml.Vector3f;
import static org.lwjgl.glfw.GLFW.*;

public class DummyGame implements Engine.IGameLogic {
    private final Renderer renderer;
    private final InputHandler inputHandler;
    private final ThirdPersonCamera camera;
    private Player player;
    private Terrain terrain;

    public DummyGame() throws Exception {
        renderer = new Renderer();
        inputHandler = new InputHandler();
        camera = new ThirdPersonCamera();
    }

    @Override
    public void init(Window window) throws Exception {
        renderer.init(window);
        inputHandler.init(window.getWindowHandle());
        terrain = new Terrain(0, 0);
        player = new Player(new Vector3f(0, 0, 0), new AnimationGraph());
    }

    @Override
    public void input(Window window) {
        inputHandler.input(window.getWindowHandle());
    }

    @Override
    public void update(float interval, Window window) {
        boolean forward = inputHandler.isKeyPressed(window.getWindowHandle(), GLFW_KEY_W);
        boolean backward = inputHandler.isKeyPressed(window.getWindowHandle(), GLFW_KEY_S);
        boolean left = inputHandler.isKeyPressed(window.getWindowHandle(), GLFW_KEY_A);
        boolean right = inputHandler.isKeyPressed(window.getWindowHandle(), GLFW_KEY_D);
        boolean jump = inputHandler.isKeyPressed(window.getWindowHandle(), GLFW_KEY_SPACE);

        player.move(interval, forward, backward, left, right, jump, 0);

        Vector2f rotVec = inputHandler.getDisplayVec();
        camera.update(player.getPosition(), rotVec.x, rotVec.y);
    }

    @Override
    public void render(Window window) {
        renderer.render(window, camera, player, terrain);
    }

    @Override
    public void cleanup() {
        renderer.cleanup();
        terrain.getMesh().cleanup();
    }
}
