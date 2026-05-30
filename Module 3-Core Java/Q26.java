class MyRunnable implements Runnable {

    String message;

    MyRunnable(String message) {
        this.message = message;
    }

    @Override
    public void run() {
        for(int i = 1; i <= 5; i++) {
            System.out.println(message);
        }
    }
}

class Q26 {
    public static void main(String[] args) {

        MyRunnable r1 = new MyRunnable("Thread 1 is running");
        MyRunnable r2 = new MyRunnable("Thread 2 is running");

        Thread t1 = new Thread(r1);
        Thread t2 = new Thread(r2);

        t1.start();
        t2.start();
    }
}