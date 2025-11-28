import fuel

def main():
    test_a()
    test_b()
    test_c()
    test_d()
    test_e()
    test_f()

def test_a():
    assert fuel.convert("1/2") == 50

def test_b():
    assert fuel.gauge(99) == "F"

def test_c():
    assert fuel.gauge(1) == "E"

def test_d():
    assert fuel.gauge(50) == "50%"

def test_e():
    try:
        fuel.convert("cat/1")
    except ValueError:
        assert True
    else:
        assert False  

def test_f():
    try:
        fuel.convert("1/0")
    except ZeroDivisionError:
        assert True
    else:
        assert False

if __name__ == "__main__":
    main()
