from twttr import shorten

def main():
    test_small()
    test_big()
    test_num()
    test_pun()


def test_small():
    assert shorten("hello world")=="hll wrld"

def test_big():
    assert shorten("HELLO WORLD")=="HLL WRLD"


def test_num():
    assert shorten("HELLO WORLD11")=="HLL WRLD11"


def test_pun():
    assert shorten("HELLO., WORLD11")=="HLL., WRLD11"



