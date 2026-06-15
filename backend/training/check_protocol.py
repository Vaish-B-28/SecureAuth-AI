from pathlib import Path

protocol_file = Path(
    "datasets/voice/ASVspoof2019/LA/LA/ASVspoof2019_LA_cm_protocols/ASVspoof2019.LA.cm.train.trn.txt"
)

with open(protocol_file, "r") as f:

    for i in range(10):

        line = f.readline()

        print(line.strip())