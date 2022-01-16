import subprocess
import sys

n = len(sys.argv)
completePath = sys.argv[1]
if n > 2:
    for i in range(2, n):
        completePath += " " + sys.argv[i]
subprocess.Popen(completePath)
