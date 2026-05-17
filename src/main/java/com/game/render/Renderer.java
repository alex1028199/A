package com.game.render;

import com.game.core.Window;
import com.game.entity.Player;
import com.game.world.Terrain;
import org.joml.Matrix4f;
import org.joml.Vector3f;

import static org.lwjgl.opengl.GL11.*;

public class Renderer {
    private final ShaderProgram sceneShader;
    private final ShaderProgram terrainShader;
    private final Matrix4f projectionMatrix;
    private static final float FOV = (float) Math.toRadians(60.0f);
    private static final float Z_NEAR = 0.01f;
    private static final float Z_FAR = 1000.f;

    public Renderer() throws Exception {
        sceneShader = new ShaderProgram();
        terrainShader = new ShaderProgram();
        projectionMatrix = new Matrix4f();
    }

    public void init(Window window) throws Exception {
        // Load shaders code and link them (omitted for brevity in this mock-up, assume loaded)
        sceneShader.createVertexShader(com.game.utils.FileUtils.loadResource("/shaders/scene.vert"));
        sceneShader.createFragmentShader(com.game.utils.FileUtils.loadResource("/shaders/scene.frag"));
        sceneShader.link();
        sceneShader.createUniform("projectionMatrix");
        sceneShader.createUniform("modelViewMatrix");
        sceneShader.createUniform("ambientLight");
        sceneShader.createUniform("texture_sampler");

        terrainShader.createVertexShader(com.game.utils.FileUtils.loadResource("/shaders/terrain.vert"));
        terrainShader.createFragmentShader(com.game.utils.FileUtils.loadResource("/shaders/terrain.frag"));
        terrainShader.link();
        terrainShader.createUniform("projectionMatrix");
        terrainShader.createUniform("modelViewMatrix");
        terrainShader.createUniform("ambientLight");
        terrainShader.createUniform("backgroundTexture");
        terrainShader.createUniform("rTexture");
        terrainShader.createUniform("gTexture");
        terrainShader.createUniform("bTexture");
        terrainShader.createUniform("blendMap");
        // terrainShader.createVertexShader(...);
        // ...
    }

    public void render(Window window, ThirdPersonCamera camera, Player player, Terrain terrain) {
        glClear(GL_COLOR_BUFFER_BIT | GL_DEPTH_BUFFER_BIT);

        if (window.isResized()) {
            glViewport(0, 0, window.getWidth(), window.getHeight());
            window.setResized(false);
        }

        updateProjectionMatrix(window.getWidth(), window.getHeight());

        // Render terrain
        terrainShader.bind();
        terrainShader.setUniform("projectionMatrix", projectionMatrix);
        Matrix4f viewMatrix = createViewMatrix(camera);
        terrainShader.setUniform("modelViewMatrix", viewMatrix);
        terrainShader.setUniform("ambientLight", new Vector3f(0.5f, 0.5f, 0.5f));
        terrain.getMesh().render();
        terrainShader.unbind();

        // Render player (model and animation)
        sceneShader.bind();
        sceneShader.setUniform("projectionMatrix", projectionMatrix);
        Matrix4f modelViewMatrix = new Matrix4f(viewMatrix).translate(player.getPosition()).rotateY((float) Math.toRadians(player.getRotationY()));
        sceneShader.setUniform("modelViewMatrix", modelViewMatrix);
        sceneShader.setUniform("ambientLight", new Vector3f(1.0f, 1.0f, 1.0f));
        // playerModel.render(); // Assume playerModel is a Mesh
        sceneShader.unbind();
    }

    private void updateProjectionMatrix(int width, int height) {
        float aspectRatio = (float) width / height;
        projectionMatrix.identity().perspective(FOV, aspectRatio, Z_NEAR, Z_FAR);
    }

    private Matrix4f createViewMatrix(ThirdPersonCamera camera) {
        Vector3f cameraPos = camera.getPosition();
        Vector3f rotation = camera.getRotation();
        Matrix4f viewMatrix = new Matrix4f();
        viewMatrix.identity();
        viewMatrix.rotate((float) Math.toRadians(rotation.x), new Vector3f(1, 0, 0))
                  .rotate((float) Math.toRadians(rotation.y), new Vector3f(0, 1, 0));
        viewMatrix.translate(-cameraPos.x, -cameraPos.y, -cameraPos.z);
        return viewMatrix;
    }

    public void cleanup() {
        sceneShader.cleanup();
        terrainShader.cleanup();
    }
}
