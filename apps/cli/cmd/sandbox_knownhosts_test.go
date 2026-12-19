package cmd

import (
	"crypto/hmac"
	"crypto/sha1"
	"encoding/base64"
	"os"
	"path/filepath"
	"testing"
)

func hashedKnownHost(salt []byte, host string) string {
	mac := hmac.New(sha1.New, salt)
	mac.Write([]byte(host))
	return "|1|" + base64.StdEncoding.EncodeToString(salt) + "|" + base64.StdEncoding.EncodeToString(mac.Sum(nil))
}

func TestRewriteKnownHostsReplacesOnlyTheAlias(t *testing.T) {
	hashedBox := hashedKnownHost([]byte("0123456789abcdefghij"), "espalier-box")
	hashedOther := hashedKnownHost([]byte("abcdefghij0123456789"), "espalier-other")
	in := "# pinned by espalier\n" +
		"espalier-box ssh-ed25519 OLD1\n" +
		hashedBox + " ssh-rsa OLD2\n" +
		"espalier-box,10.0.0.1 ecdsa-sha2-nistp256 OLD3\n" +
		hashedOther + " ssh-ed25519 KEEP1\n" +
		"espalier-boxer ssh-ed25519 KEEP2\n" +
		"@revoked espalier-box ssh-ed25519 REVOKED\n"
	got := rewriteKnownHosts(in, "espalier-box", []string{"ssh-ed25519 NEW1", "ssh-rsa NEW2"})
	want := "# pinned by espalier\n" +
		hashedOther + " ssh-ed25519 KEEP1\n" +
		"espalier-boxer ssh-ed25519 KEEP2\n" +
		"@revoked espalier-box ssh-ed25519 REVOKED\n" +
		"espalier-box ssh-ed25519 NEW1\n" +
		"espalier-box ssh-rsa NEW2\n"
	if got != want {
		t.Errorf("rewrite:\n%s\nwant:\n%s", got, want)
	}
}

func TestSyncKnownHosts(t *testing.T) {
	path := filepath.Join(t.TempDir(), "ssh", "known_hosts")
	changed, err := syncKnownHosts(path, "espalier-box", nil)
	if err != nil || changed {
		t.Fatalf("no keys: changed=%v err=%v", changed, err)
	}
	if _, err := os.Stat(path); !os.IsNotExist(err) {
		t.Fatalf("no keys should not create the file, stat err = %v", err)
	}
	keys := []string{"ssh-ed25519 AAAA"}
	changed, err = syncKnownHosts(path, "espalier-box", keys)
	if err != nil || !changed {
		t.Fatalf("first sync: changed=%v err=%v", changed, err)
	}
	if got := readFile(t, path); got != "espalier-box ssh-ed25519 AAAA\n" {
		t.Errorf("known_hosts = %q", got)
	}
	assertPerm(t, path, 0o600)
	changed, err = syncKnownHosts(path, "espalier-box", keys)
	if err != nil || changed {
		t.Fatalf("second sync should be a no-op: changed=%v err=%v", changed, err)
	}
	changed, err = syncKnownHosts(path, "espalier-box", []string{"ssh-ed25519 BBBB"})
	if err != nil || !changed {
		t.Fatalf("rotated key: changed=%v err=%v", changed, err)
	}
	if got := readFile(t, path); got != "espalier-box ssh-ed25519 BBBB\n" {
		t.Errorf("known_hosts after rotation = %q", got)
	}
}

func TestSSHHostKeyAlias(t *testing.T) {
	cases := map[string]string{
		"espalier-box":     "espalier-box",
		"dev@Espalier-Box": "espalier-box",
		" espalier-box\n":  "espalier-box",
	}
	for in, want := range cases {
		if got := sshHostKeyAlias(in); got != want {
			t.Errorf("sshHostKeyAlias(%q) = %q, want %q", in, got, want)
		}
	}
}
