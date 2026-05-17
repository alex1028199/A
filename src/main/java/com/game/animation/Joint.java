package com.game.animation;

import org.joml.Matrix4f;
import java.util.ArrayList;
import java.util.List;

public class Joint {
    private final int index;
    private final String name;
    private final List<Joint> children;

    private Matrix4f animatedTransform;
    private final Matrix4f localBindTransform;
    private Matrix4f inverseBindTransform;

    public Joint(int index, String name, Matrix4f localBindTransform) {
        this.index = index;
        this.name = name;
        this.localBindTransform = localBindTransform;
        this.children = new ArrayList<>();
        this.animatedTransform = new Matrix4f();
        this.inverseBindTransform = new Matrix4f();
    }

    public void addChild(Joint child) {
        this.children.add(child);
    }

    public void calcInverseBindTransform(Matrix4f parentBindTransform) {
        Matrix4f bindTransform = new Matrix4f(parentBindTransform).mul(localBindTransform);
        this.inverseBindTransform = new Matrix4f(bindTransform).invert();
        for (Joint child : children) {
            child.calcInverseBindTransform(bindTransform);
        }
    }

    public int getIndex() { return index; }
    public String getName() { return name; }
    public List<Joint> getChildren() { return children; }
    public Matrix4f getAnimatedTransform() { return animatedTransform; }
    public void setAnimatedTransform(Matrix4f animatedTransform) { this.animatedTransform = animatedTransform; }
    public Matrix4f getInverseBindTransform() { return inverseBindTransform; }
}
