package com.game.animation;

import org.joml.Quaternionf;
import org.joml.Vector3f;
import org.joml.Matrix4f;
import java.util.Map;

public record Keyframe(float time, Map<String, JointTransform> jointTransforms) {
}

record JointTransform(Vector3f position, Quaternionf rotation) {
    public Matrix4f getLocalTransform() {
        return new Matrix4f().translate(position).rotate(rotation);
    }

}
