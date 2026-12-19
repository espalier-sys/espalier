package commands

import (
	"io"

	"github.com/espalier-sys/espalier/espalierctl/internal/cli"
	"github.com/espalier-sys/espalier/espalierctl/internal/notices"
)

func Licenses() *cli.Command {
	return &cli.Command{
		Name:    "licenses",
		Summary: "show the licenses of the open-source software built into espalierctl",
		Usage: `espalierctl licenses - print third-party notices

espalierctl is part of Espalier, free software under the GNU Affero General
Public License v3.0, with its source at https://github.com/espalier-sys/espalier.
This prints the copyright notices and license texts of the open-source code
compiled into this binary.
`,
		Run: func(c *cli.Context, args []string) error {
			_, err := io.WriteString(c.Stdout, notices.ThirdParty)
			return err
		},
	}
}
