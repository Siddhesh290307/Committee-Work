from bank import value

def main():
        test_a()
        test_b()
        test_c()



def test_a():
        assert value("Hello")==0


def test_b():
        assert value("hi")==20

def test_c():
        assert value("motor")==100

