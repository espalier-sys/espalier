package main

import (
	"os"
	"path/filepath"

	"github.com/espalier-sys/espalier/espalierctl/internal/cli"
	"github.com/espalier-sys/espalier/espalierctl/internal/commands"
)

func main() {
	registry := cli.NewRegistry(commands.All()...)
	os.Exit(cli.Main(registry, filepath.Base(os.Args[0]), os.Args[1:]))
}
