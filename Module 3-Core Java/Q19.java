interface Playable {

    void play();
}

class Guitar implements Playable {

    @Override
    public void play() {
        System.out.println("Playing Guitar");
    }
}

class Piano implements Playable {

    @Override
    public void play() {
        System.out.println("Playing Piano");
    }
}

class Q19 {
    public static void main(String[] args) {

        Guitar g = new Guitar();
        Piano p = new Piano();

        g.play();
        p.play();
    }
}