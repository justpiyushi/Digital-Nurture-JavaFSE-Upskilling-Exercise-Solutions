import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.Callable;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

class MyTask implements Callable<Integer> {

    int number;

    MyTask(int number) {
        this.number = number;
    }

    @Override
    public Integer call() {
        return number * number;
    }
}

class Q41 {
    public static void main(String[] args) throws Exception {

        ExecutorService executor =
            Executors.newFixedThreadPool(3);

        List<Future<Integer>> futures =
            new ArrayList<>();

        for(int i = 1; i <= 5; i++) {

            MyTask task = new MyTask(i);

            Future<Integer> future =
                executor.submit(task);

            futures.add(future);
        }

        for(Future<Integer> future : futures) {

            System.out.println(
                "Result: " + future.get()
            );
        }

        executor.shutdown();
    }
}