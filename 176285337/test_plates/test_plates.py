from plates import is_valid


def main():
    test_a()
    test_b()
    test_c()
    test_d()
    test_e()
    test_f()

def test_a():
    assert is_valid("A222")==False

def test_b():
    assert is_valid("A222222")==False

def test_c():
    assert is_valid("AA2A2")==False

def test_d():
    assert is_valid("AA,22")==False

def test_e():
    assert is_valid("AA022")==False



def test_f():
    assert is_valid("AA222")==True


