package com.game.input;

import org.joml.Vector2f;
import static org.lwjgl.glfw.GLFW.*;

public class InputHandler {
    private final Vector2f previousPos;
    private final Vector2f currentPos;
    private final Vector2f displayVec;
    private boolean inWindow = false;
    private boolean leftButtonPressed = false;
    private boolean rightButtonPressed = false;

    public InputHandler() {
        previousPos = new Vector2f(-1, -1);
        currentPos = new Vector2f(0, 0);
        displayVec = new Vector2f();
    }

    public void init(long windowHandle) {
        glfwSetCursorPosCallback(windowHandle, (window, xpos, ypos) -> {
            currentPos.x = (float) xpos;
            currentPos.y = (float) ypos;
        });
        glfwSetCursorEnterCallback(windowHandle, (window, entered) -> inWindow = entered);
        glfwSetMouseButtonCallback(windowHandle, (window, button, action, mods) -> {
            leftButtonPressed = button == GLFW_MOUSE_BUTTON_1 && action == GLFW_PRESS;
            rightButtonPressed = button == GLFW_MOUSE_BUTTON_2 && action == GLFW_PRESS;
        });
    }

    public Vector2f getDisplayVec() { return displayVec; }

    public void input(long windowHandle) {
        displayVec.x = 0;
        displayVec.y = 0;
        if (previousPos.x > 0 && previousPos.y > 0 && inWindow) {
            double deltax = currentPos.x - previousPos.x;
            double deltay = currentPos.y - previousPos.y;
            boolean rotateX = deltax != 0;
            boolean rotateY = deltay != 0;
            if (rotateX) displayVec.y = (float) deltax;
            if (rotateY) displayVec.x = (float) deltay;
        }
        previousPos.x = currentPos.x;
        previousPos.y = currentPos.y;
    }

    public boolean isKeyPressed(long windowHandle, int keyCode) {
        return glfwGetKey(windowHandle, keyCode) == GLFW_PRESS;
    }
}
